# Reverse Proxy Architecture & Integration Guide

**Scope:** Local analysis of `/Users/mudassar/Project/SirfBill_Website` and `/Users/mudassar/Backups/Naiyo24-Incident-sirfbill_website/`.
**Note:** No SSH or remote commands were executed. Host-level reverse proxy and Cloudflare Tunnel configurations live outside the `sirfbill_website` container rootfs and **must be verified on the live server**.

---

## 1. What We Know from Local Evidence

| Item | Observed Value | Source |
| :--- | :--- | :--- |
| **Domain** | `sirfbill.in` (also hit on `:8080`) | `container-logs.txt` |
| **Container Port** | `3008:3008` | `app/docker-compose.yml` in `sirfbill_website-rootfs.tar` |
| **Docker Network** | `sirfbill_website_default` | `container-evidence.txt` |
| **Backend API** | `http://192.168.0.159:8000` (`VITE_API_BASE_URL`) | `.env` |

---

## 2. Items Requiring Verification on the Live Server

Because the incident backup only contains the `sirfbill_website` container, the following **cannot** be determined locally and must be checked on the server:

1. **Active Reverse Proxy (Nginx / Apache / Traefik / Caddy):** Which proxy is installed and listening on ports `80` / `443` / `8080`.
2. **Apache on Port 8080 / pgAdmin:** Whether Apache is bound to `8080` for pgAdmin or other apps.
3. **Cloudflare Tunnel (`cloudflared`):** Whether `cloudflared` routes `sirfbill.in` to a reverse proxy (e.g., `http://localhost:80`) or directly to `http://localhost:3008`.
4. **Other Applications (Pharmacy, Restaurant, Backend):** Whether they share a single reverse proxy config or have separate virtual hosts / tunnel ingress rules.

### Quick Read-Only Verification Commands (Run on Server)
```bash
# 1. Check listening ports (80, 443, 3008, 8000, 8080)
sudo ss -tulpn | grep -E ':(80|443|3008|8000|8080)\b'

# 2. Check running Docker containers and their port mappings
docker ps --format "table {{.Names}}\t{{.Image}}\t{{.Ports}}"

# 3. Check Cloudflare Tunnel ingress rules (if using cloudflared)
sudo cat /etc/cloudflared/config.yml 2>/dev/null || ps aux | grep cloudflared

# 4. Check Nginx / Apache virtual hosts
sudo grep -rn "sirfbill" /etc/nginx/ /etc/apache2/ 2>/dev/null
```

---

## 3. Architecture Diagram

```mermaid
flowchart LR
    User["Client Browser"] --> CF["Cloudflare Edge / Tunnel (cloudflared)"]
    CF -->|"Verify: Direct to :3008 or via Proxy?"| Proxy["Reverse Proxy (Nginx / Apache / Traefik) [Verify on Server]"]
    Proxy -->|"sirfbill.in"| Web["sirfbill_website (Nginx Unprivileged :8080)"]
    Proxy -->|"Verify: Other domains"| Other["Pharmacy / Restaurant / pgAdmin [Verify on Server]"]
    User -->|"API calls (VITE_API_BASE_URL)"| API["Backend API (192.168.0.159:8000)"]
```

---

## 4. Port Conflict Analysis & Safe Integration

- **Potential Port `8080` Conflict:**
  If Apache (or pgAdmin) is already listening on host port `8080`, binding `sirfbill_website` to `127.0.0.1:8080:8080` will fail to start.
- **Safe Integration Strategy:**
  - Keep the **container internal port** at `8080` (required by `nginx-unprivileged`).
  - On the **host** side of `docker-compose.yml`, either:
    - **Option A (Host Reverse Proxy / Cloudflare Tunnel):** Bind to `127.0.0.1:3008:8080` (reusing the existing `3008` upstream port expected by `cloudflared` or the reverse proxy, but **only on localhost**).
    - **Option B (Docker Proxy Network):** Remove `ports:` completely and attach `sirfbill_website` to the reverse proxy's external Docker network.

---

## 5. Proposed Reverse Proxy Configuration

### Option A: Nginx Server Block (if Nginx is the host proxy)
```nginx
server {
    listen 80;
    server_name sirfbill.in www.sirfbill.in;

    location / {
        proxy_pass http://127.0.0.1:3008;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Option B: Cloudflare Tunnel Ingress (if `cloudflared` routes directly)
```yaml
ingress:
  - hostname: sirfbill.in
    service: http://127.0.0.1:3008
  - hostname: www.sirfbill.in
    service: http://127.0.0.1:3008
  # ... existing rules for Pharmacy, Restaurant, Backend, pgAdmin ...
  - service: http_status:404
```
