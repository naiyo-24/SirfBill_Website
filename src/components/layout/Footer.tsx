import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#0f172a', color: '#f8fafc', padding: '5rem 0 2rem' }}>
      <div className="container">
        <div className="footer-grid">
          
          {/* Brand Column */}
          <div>
            <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center' }}>
              <div>
                <img src="/images/LOGO_DM.png" alt="SirfBill Logo" style={{ height: '60px' }} />
              </div>
            </div>
            <p style={{ color: '#94a3b8', lineHeight: 1.6, maxWidth: '300px', marginBottom: '1.25rem' }}>
              The high-speed billing and operations software for pharmacies, restaurants, and custom enterprises. Engineered for speed and scale.
            </p>
            <a
              href="https://incorviafinance.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-incorvia-badge"
            >
              <span className="footer-incorvia-dot" />
              <span>A Project for <strong>Incorvia Finance</strong> ↗</span>
            </a>
          </div>

          {/* Product Links */}
          <div>
            <h4 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '1.5rem', fontWeight: 600 }}>Product</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><Link to="/features" style={{ color: '#94a3b8', textDecoration: 'none' }}>All Features</Link></li>
              <li><Link to="/pharmacy" style={{ color: '#94a3b8', textDecoration: 'none' }}>Pharmacy POS</Link></li>
              <li><Link to="/restaurant" style={{ color: '#94a3b8', textDecoration: 'none' }}>Restaurant POS</Link></li>
              <li><Link to="/custom-billing" style={{ color: '#94a3b8', textDecoration: 'none' }}>Custom Billing</Link></li>
              <li><Link to="/crm" style={{ color: '#94a3b8', textDecoration: 'none' }}>Clinic CRM</Link></li>
              <li><Link to="/lab" style={{ color: '#94a3b8', textDecoration: 'none' }}>Lab Diagnostics</Link></li>
              <li><Link to="/pricing" style={{ color: '#94a3b8', textDecoration: 'none' }}>Pricing</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '1.5rem', fontWeight: 600 }}>Company</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><Link to="/about" style={{ color: '#94a3b8', textDecoration: 'none' }}>About Us</Link></li>
              <li><Link to="/contact" style={{ color: '#94a3b8', textDecoration: 'none' }}>Contact</Link></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '1.5rem', fontWeight: 600 }}>Legal</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><Link to="/terms" style={{ color: '#94a3b8', textDecoration: 'none' }}>Terms & Conditions</Link></li>
              <li><Link to="/privacy" style={{ color: '#94a3b8', textDecoration: 'none' }}>Privacy Policy</Link></li>
              <li><Link to="/refund" style={{ color: '#94a3b8', textDecoration: 'none' }}>Refund Policy</Link></li>
              <li><Link to="/security" style={{ color: '#94a3b8', textDecoration: 'none' }}>Data Security</Link></li>
              <li><Link to="/account-deletion" style={{ color: '#94a3b8', textDecoration: 'none' }}>Account Deletion</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: '1px solid #1e293b', paddingTop: '2rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <p style={{ color: '#64748b', fontSize: '0.9rem', margin: 0 }}>
            &copy; {new Date().getFullYear()} SirfBill &middot; A Project for{' '}
            <a
              href="https://incorviafinance.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#94a3b8', textDecoration: 'none', fontWeight: 600 }}
            >
              Incorvia Finance
            </a>
            . All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <a
              href="https://naiyo24.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Naiyo24 Website"
              title="Website"
              className="footer-social-link"
              style={{ '--hover-color': '#22C55E' } as React.CSSProperties}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/naiyo24_official/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Naiyo24 Instagram"
              title="Instagram"
              className="footer-social-link"
              style={{ '--hover-color': '#E4405F' } as React.CSSProperties}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/naiyo24-official/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Naiyo24 LinkedIn"
              title="LinkedIn"
              className="footer-social-link"
              style={{ '--hover-color': '#0A66C2' } as React.CSSProperties}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/Naiyo24/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Naiyo24 Facebook"
              title="Facebook"
              className="footer-social-link"
              style={{ '--hover-color': '#1877F2' } as React.CSSProperties}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@naiyo24_official"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Naiyo24 YouTube"
              title="YouTube"
              className="footer-social-link"
              style={{ '--hover-color': '#FF0000' } as React.CSSProperties}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
