# SirfBill Website — Hardened Production Rebuild Proposal

**Status:** Proposal for Review (No application source code modified; nothing deployed)
**Reference:** [SOURCE_COMPARISON_REPORT.md](file:///Users/mudassar/Project/SirfBill_Website/SOURCE_COMPARISON_REPORT.md)

---

## 1. Security & Architecture Summary

1. **Multi-Stage Build:** Compiles static assets in `node:20-alpine` and discards Node.js, `npm`, and `node_modules` from the runtime image.
2. **Vite Security Patch:** Upgrades `vite` from `8.3.2` to **`>=8.3.7`** (patches **CVE-2026-140097 / GHSA-p4f5-76q4-ffq7**) and eliminates the Vite dev server from production entirely.
3. **Unprivileged Runtime:** Uses `nginxinc/nginx-unprivileged:1.27-alpine` listening on port **8080** as non-root user `nginx` (UID `101`).
4. **Container Hardening:**
   - `read_only: true` root filesystem
   - `cap_drop: ["ALL"]` (drops all Linux capabilities)
   - `security_opt: ["no-new-privileges:true"]`
   - `tmpfs` mounts for `/var/cache/nginx`, `/var/run`, and `/tmp` with `uid=101,gid=101`
5. **Port Exposure:** Port `3008` is **not** exposed publicly. The container listens on `8080` internally (or bound to `127.0.0.1:8080:8080` if the reverse proxy runs on the host) pending review of the existing reverse proxy architecture.
6. **Backend API Integration:** Preserves `VITE_API_BASE_URL=http://192.168.0.159:8000` by passing it as a Docker `build` argument (`ARG VITE_API_BASE_URL`) during `npm run build` in Stage 1 (since Vite inlines `VITE_*` variables at build time).

---

## 2. Proposed `package.json` Dependency Update

Upgrade `vite` to at least `8.3.7` before building:

```bash
npm install -D vite@^8.3.7
```

---

## 3. Proposed `Dockerfile`

```dockerfile
# Stage 1: Build static assets
FROM node:20-alpine AS builder
WORKDIR /app

ARG VITE_API_BASE_URL=http://192.168.0.159:8000
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
RUN npm run build

# Stage 2: Serve static assets with unprivileged NGINX
FROM nginxinc/nginx-unprivileged:1.27-alpine AS production

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder --chown=101:101 /app/dist /usr/share/nginx/html

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
```

---

## 4. Proposed `nginx.conf`

```nginx
server {
    listen 8080;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Cache static assets
    location ~* \.(?:js|css|png|jpg|jpeg|gif|svg|ico|woff2?|mp4)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # SPA fallback
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

## 5. Proposed `docker-compose.yml`

```yaml
services:
  web:
    build:
      context: .
      dockerfile: Dockerfile
      args:
        VITE_API_BASE_URL: ${VITE_API_BASE_URL:-http://192.168.0.159:8000}
    container_name: sirfbill_website
    # Do not expose 3008 publicly. Bind to localhost only for host reverse proxy,
    # or remove `ports` if using a shared Docker proxy network.
    ports:
      - "127.0.0.1:8080:8080"
    restart: unless-stopped
    read_only: true
    cap_drop:
      - ALL
    security_opt:
      - no-new-privileges:true
    tmpfs:
      - /var/cache/nginx:uid=101,gid=101,mode=0755
      - /var/run:uid=101,gid=101,mode=0755
      - /tmp:uid=101,gid=101,mode=1777
```

---

## 6. Backend Dependency Note

- The frontend build references `VITE_API_BASE_URL=http://192.168.0.159:8000`.
- Verify that `192.168.0.159:8000` is reachable from client browsers (or routed through the reverse proxy) and that the backend service itself was not affected by the container compromise.
