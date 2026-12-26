import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="about-page" style={{ backgroundColor: 'var(--background)' }}>
      {/* Hero Section */}
      <section className="about-hero about-section" style={{ padding: '6rem 0', backgroundColor: '#ffffff', borderBottom: '1px solid var(--border)' }}>
        <div className="container about-hero-grid" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4rem' }}>
          <div className="about-hero-text" style={{ flex: '1 1 48%', minWidth: 0 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary-dark)', padding: '0.4rem 1rem', borderRadius: '50px', fontWeight: 600, fontSize: '0.85rem' }}>
                <span style={{ backgroundColor: 'var(--primary)', color: 'white', borderRadius: '50%', width: '16px', height: '16px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>✓</span>
                About SirfBill
              </div>
              <a
                href="https://incorviafinance.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-incorvia-pill"
              >
                A Project for <strong>Incorvia Finance</strong> ↗
              </a>
            </div>
            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '1.5rem', color: '#0f172a', lineHeight: 1.15 }}>
              Transforming <span style={{ color: 'var(--primary)' }}>Billing & Commerce</span> for Modern Businesses
            </h1>
            <p style={{ fontSize: 'clamp(1rem, 2.2vw, 1.15rem)', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.6 }}>
              SirfBill started with a clear purpose: eliminate billing friction, error-prone manual calculations, and outdated software so businesses can operate at the speed of modern commerce.
            </p>
            <p style={{ fontSize: 'clamp(1rem, 2.2vw, 1.15rem)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              From fast-paced retail pharmacies and healthcare providers to bustling restaurants and tailor-made custom enterprise solutions, SirfBill delivers the speed, accuracy, and flexibility required to scale.
            </p>
          </div>
          <div className="about-hero-media" style={{ flex: '1 1 40%', minWidth: 0, position: 'relative' }}>
            {/* Using a placeholder for an office/team image */}
            <div style={{ width: '100%', backgroundColor: '#ffffff', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
              <img src="/images/home.png" alt="Modern Point of Sale and Commerce Team" style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain' }} />
            </div>
            <div className="about-hero-badge" style={{ position: 'absolute', bottom: '-20px', left: '-20px', backgroundColor: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ fontSize: '2.25rem' }}>⚡</div>
              <div>
                <div style={{ fontWeight: '800', fontSize: '1.15rem', color: '#0f172a' }}>Since 2019</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>Innovating High-Speed Billing</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-section" style={{ padding: '5rem 0', backgroundColor: '#f8fafc' }}>
        <div className="container about-mission-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '3rem' }}>
          <div className="about-card" style={{ backgroundColor: 'white', padding: '3rem', borderRadius: '16px', border: '1px solid var(--border)', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
            <div style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', marginBottom: '1.5rem' }}>🎯</div>
            <h3 style={{ fontSize: 'clamp(1.4rem, 3vw, 1.75rem)', marginBottom: '1rem', color: '#0f172a' }}>Our Mission</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              To empower pharmacies, restaurants, and growing enterprises with accessible, high-performance billing systems that eliminate errors, speed up checkout, and provide deep real-time operational insights.
            </p>
          </div>
          <div className="about-card" style={{ backgroundColor: 'white', padding: '3rem', borderRadius: '16px', border: '1px solid var(--border)', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
            <div style={{ backgroundColor: '#e0f2fe', color: '#0ea5e9', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', marginBottom: '1.5rem' }}>👁️</div>
            <h3 style={{ fontSize: 'clamp(1.4rem, 3vw, 1.75rem)', marginBottom: '1rem', color: '#0f172a' }}>Our Vision</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              To become the most reliable and customizable billing platform globally — enabling businesses of every size to mold invoice design, inventory tracking, and tax handling to their exact workflows.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="about-section" style={{ padding: '6rem 0', backgroundColor: 'white' }}>
        <div className="container">
          <div className="about-section-header" style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', color: '#0f172a', marginBottom: '1rem' }}>Core Values We Live By</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: 'clamp(0.98rem, 2vw, 1.1rem)' }}>The fundamental principles that guide our product development and customer support every single day.</p>
          </div>
          
          <div className="about-values-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '2rem' }}>
            {[
              { icon: '🤝', title: 'Customer First', desc: 'We build features based on real feedback from pharmacists and doctors, not assumptions.' },
              { icon: '🔒', title: 'Data Security', desc: 'Patient health data is sacred. We employ bank-grade encryption to ensure total privacy.' },
              { icon: '⚡', title: 'Relentless Speed', desc: 'In a medical emergency, every second counts. Our software is engineered for instant response times.' },
              { icon: '💡', title: 'Continuous Innovation', desc: 'We never stop improving. We consistently ship free updates to keep our users ahead of the curve.' }
            ].map((value, idx) => (
              <div key={idx} className="about-value-card" style={{ padding: '2rem', backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px solid var(--border)' }}>
                <div style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>{value.icon}</div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', color: '#1e293b' }}>{value.title}</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Incorvia Finance */}
      <section className="about-section" style={{ padding: '5rem 0', backgroundColor: '#f8fafc', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div className="about-section-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary-dark)', padding: '0.4rem 1rem', borderRadius: '50px', fontWeight: 600, fontSize: '0.85rem', marginBottom: '1rem' }}>
              <span style={{ backgroundColor: 'var(--primary)', color: 'white', borderRadius: '50%', width: '16px', height: '16px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>✓</span>
              Incorvia Finance
            </div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', color: '#0f172a', marginBottom: '0.75rem' }}>A Project for Incorvia Finance</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '650px', margin: '0 auto', fontSize: 'clamp(0.98rem, 2vw, 1.05rem)' }}>
              SirfBill is built as a dedicated billing and commerce platform for Incorvia Finance, bringing together modern software with financial, tax, and compliance expertise.
            </p>
          </div>

          <div
            className="about-partner-card"
            style={{
              maxWidth: '1040px',
              margin: '0 auto',
              backgroundColor: 'white',
              padding: '3rem',
              borderRadius: '16px',
              border: '1px solid var(--border)',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
            }}
          >
            <div
              className="about-partner-header"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '2rem',
                marginBottom: '2.5rem',
                paddingBottom: '2rem',
                borderBottom: '1px solid var(--border)'
              }}
            >
              <div className="about-partner-info" style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem', flex: '1 1 360px', minWidth: 0 }}>
                <div
                  style={{
                    backgroundColor: 'var(--primary-light)',
                    color: 'var(--primary)',
                    width: '68px',
                    height: '68px',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    flexShrink: 0
                  }}
                >
                  💼
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--primary-dark)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.35rem' }}>
                    Powered by Incorvia Finance
                  </div>
                  <h3 style={{ fontSize: 'clamp(1.5rem, 3.5vw, 1.9rem)', color: '#0f172a', marginBottom: '0.75rem' }}>Incorvia Finance</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                    SirfBill is a project created for Incorvia Finance. Established in 2021 and based in Jadavpur, Kolkata, Incorvia Finance is a financial, taxation, and corporate consultancy firm dedicated to helping businesses stay compliant, manage their finances, and scale with confidence.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem 1.25rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <span>📍 Chittaranjan Colony, Jadavpur, Kolkata</span>
                    <span>📅 Est. 2021</span>
                  </div>
                </div>
              </div>

              <a
                href="https://incorviafinance.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary about-partner-btn"
                style={{ padding: '0.85rem 1.75rem', fontSize: '1rem', borderRadius: '50px', whiteSpace: 'nowrap' }}
              >
                Visit Incorvia Finance ↗
              </a>
            </div>

            <div className="about-partner-services" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: '1.5rem' }}>
              {[
                { icon: '📊', title: 'Taxation & Accounting', desc: 'Income tax filing, bookkeeping, tax planning, and audit support.' },
                { icon: '🧾', title: 'GST Compliance', desc: 'GST registration, periodic return filing, and compliance management.' },
                { icon: '🏢', title: 'Corporate Services', desc: 'Business incorporation, licensing, and ongoing compliance advisory.' },
                { icon: '💡', title: 'Financial & Loan Advisory', desc: 'Business loans, funding consultancy, and banking advisory support.' }
              ].map((service, idx) => (
                <div
                  key={idx}
                  className="about-partner-service-card"
                  style={{
                    padding: '1.5rem',
                    backgroundColor: '#f8fafc',
                    borderRadius: '12px',
                    border: '1px solid var(--border)'
                  }}
                >
                  <div style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>{service.icon}</div>
                  <h4 style={{ fontSize: '1.05rem', color: '#1e293b', marginBottom: '0.5rem' }}>{service.title}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-section" style={{ padding: '5rem 0', backgroundColor: '#0f172a', color: 'white' }}>
        <div className="container">
          <div className="about-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', textAlign: 'center' }}>
            <div>
              <div className="about-stat-value" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: '800', color: 'var(--primary)', marginBottom: '0.5rem' }}>15k+</div>
              <div style={{ color: '#cbd5e1', fontWeight: 600, fontSize: '0.95rem' }}>Active Businesses</div>
            </div>
            <div>
              <div className="about-stat-value" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: '800', color: '#3b82f6', marginBottom: '0.5rem' }}>50M+</div>
              <div style={{ color: '#cbd5e1', fontWeight: 600, fontSize: '0.95rem' }}>Invoices Generated</div>
            </div>
            <div>
              <div className="about-stat-value" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: '800', color: '#a855f7', marginBottom: '0.5rem' }}>99.9%</div>
              <div style={{ color: '#cbd5e1', fontWeight: 600, fontSize: '0.95rem' }}>Server Uptime</div>
            </div>
            <div>
              <div className="about-stat-value" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: '800', color: '#f97316', marginBottom: '0.5rem' }}>24/7</div>
              <div style={{ color: '#cbd5e1', fontWeight: 600, fontSize: '0.95rem' }}>Customer Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-section" style={{ padding: '6rem 0', backgroundColor: '#ffffff', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', marginBottom: '1.25rem', color: '#0f172a' }}>Be Part of Our Journey</h2>
          <p style={{ fontSize: 'clamp(0.98rem, 2vw, 1.1rem)', color: 'var(--text-secondary)', marginBottom: '2.25rem', maxWidth: '650px', margin: '0 auto 2.25rem' }}>
            Whether you are running a pharmacy, expanding a restaurant chain, or need custom billing software engineered for your enterprise.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <Link to="/contact" className="btn btn-primary about-cta-btn" style={{ padding: '1rem 2rem', fontSize: '1.05rem', borderRadius: '50px' }}>
              Contact Us Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
