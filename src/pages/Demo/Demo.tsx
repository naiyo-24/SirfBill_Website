import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const Demo = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessType, setBusinessType] = useState('Retail Pharmacy & Medical Store');
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact/demo`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          first_name: firstName.trim(),
          last_name: lastName.trim(),
          business_name: businessName.trim(),
          phone: phone.trim(),
          business_type: businessType,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const rawDetail = data && (data.detail || data.message);
        const detail = Array.isArray(rawDetail)
          ? rawDetail.map((d: any) => d?.msg || JSON.stringify(d)).join(', ')
          : typeof rawDetail === 'object' && rawDetail !== null
          ? rawDetail.msg || rawDetail.message || JSON.stringify(rawDetail)
          : rawDetail || 'Failed to schedule demo. Please try again.';
        throw new Error(detail);
      }

      setSuccessMessage(
        (data && data.message) ||
          'Thank you! Your 1-on-1 demo has been scheduled.'
      );
      setFirstName('');
      setLastName('');
      setBusinessName('');
      setPhone('');
      setBusinessType('Retail Pharmacy & Medical Store');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to reach the server. Please try again later.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="demo-page"
      style={{
        background: 'linear-gradient(180deg, #f0fdf4 0%, #f8fafc 45%, #ffffff 100%)',
        minHeight: '100vh',
        padding: '4.5rem 0 6rem',
      }}
    >
      <div className="container demo-details" style={{ maxWidth: '1240px', display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
        
        {/* Left Side: Copy */}
        <div style={{ flex: '1 1 400px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary-dark)', padding: '0.4rem 1rem', borderRadius: '50px', fontWeight: 600, fontSize: '0.85rem', marginBottom: '1.5rem' }}>
            <span style={{ backgroundColor: 'var(--primary)', color: 'white', borderRadius: '50%', width: '16px', height: '16px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>✓</span>
            Free 14-Day Trial
          </div>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            See SirfBill in <span style={{ color: 'var(--primary)' }}>Action</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', marginBottom: '2.5rem', lineHeight: 1.6 }}>
            Schedule a personalized 1-on-1 demo with our product experts. We'll show you exactly how SirfBill can streamline your pharmacy, restaurant, or custom billing operations.
          </p>

          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', padding: '1rem 1.15rem', backgroundColor: '#ffffff', borderRadius: '14px', border: '1px solid var(--border)', boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)' }}>
              <div style={{ backgroundColor: '#e0f2fe', color: '#0ea5e9', width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 800 }}>✓</div>
              <div>
                <h4 style={{ color: '#0f172a', marginBottom: '0.2rem', fontSize: '1.05rem' }}>Tailored Walkthrough</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: 0 }}>We focus on the exact modules and workflows you need.</p>
              </div>
            </li>
            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', padding: '1rem 1.15rem', backgroundColor: '#ffffff', borderRadius: '14px', border: '1px solid var(--border)', boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)' }}>
              <div style={{ backgroundColor: '#fce7f3', color: '#ec4899', width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 800 }}>✓</div>
              <div>
                <h4 style={{ color: '#0f172a', marginBottom: '0.2rem', fontSize: '1.05rem' }}>Live Q&amp;A</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: 0 }}>Get all your technical, hardware, and pricing questions answered.</p>
              </div>
            </li>
            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', padding: '1rem 1.15rem', backgroundColor: '#ffffff', borderRadius: '14px', border: '1px solid var(--border)', boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)' }}>
              <div style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 800 }}>✓</div>
              <div>
                <h4 style={{ color: '#0f172a', marginBottom: '0.2rem', fontSize: '1.05rem' }}>Free Setup &amp; Migration</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: 0 }}>We'll help configure your custom invoice templates and import inventory.</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Right Side: Form */}
        <div style={{ flex: '1 1 500px' }}>
          <div
            className="card"
            style={{
              padding: '2.75rem',
              borderRadius: '20px',
              border: '1px solid var(--border)',
              borderTop: '5px solid var(--primary)',
              boxShadow: '0 24px 50px -12px rgba(15, 23, 42, 0.12)',
              backgroundColor: '#ffffff',
            }}
          >
            <div style={{ marginBottom: '1.75rem' }}>
              <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.35rem' }}>Book Your Demo</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: 0 }}>
                Fill in your details and our product expert will call you shortly.
              </p>
            </div>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600, color: '#334155' }}>First Name</label>
                  <input
                    type="text"
                    required
                    disabled={submitting}
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="John"
                    style={{ 
                    width: '100%', padding: '0.85rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '1rem', fontFamily: 'inherit', transition: 'border-color 0.2s ease'
                  }} onFocus={(e) => e.target.style.borderColor = 'var(--primary)'} onBlur={(e) => e.target.style.borderColor = '#cbd5e1'} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600, color: '#334155' }}>Last Name</label>
                  <input
                    type="text"
                    required
                    disabled={submitting}
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Doe"
                    style={{ 
                    width: '100%', padding: '0.85rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '1rem', fontFamily: 'inherit', transition: 'border-color 0.2s ease'
                  }} onFocus={(e) => e.target.style.borderColor = 'var(--primary)'} onBlur={(e) => e.target.style.borderColor = '#cbd5e1'} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600, color: '#334155' }}>Business Name</label>
                <input
                  type="text"
                  required
                  disabled={submitting}
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Apollo Pharmacy / Cafe Bistro / Apex Store"
                  style={{ 
                  width: '100%', padding: '0.85rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '1rem', fontFamily: 'inherit', transition: 'border-color 0.2s ease'
                }} onFocus={(e) => e.target.style.borderColor = 'var(--primary)'} onBlur={(e) => e.target.style.borderColor = '#cbd5e1'} />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600, color: '#334155' }}>Phone Number</label>
                <input
                  type="tel"
                  required
                  disabled={submitting}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91"
                  style={{ 
                  width: '100%', padding: '0.85rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '1rem', fontFamily: 'inherit', transition: 'border-color 0.2s ease'
                }} onFocus={(e) => e.target.style.borderColor = 'var(--primary)'} onBlur={(e) => e.target.style.borderColor = '#cbd5e1'} />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600, color: '#334155' }}>Business Type</label>
                <div style={{ position: 'relative' }}>
                  <select
                    disabled={submitting}
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    style={{ 
                    width: '100%', padding: '0.85rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '1rem', backgroundColor: 'white', appearance: 'none', cursor: 'pointer', fontFamily: 'inherit', transition: 'border-color 0.2s ease'
                  }} onFocus={(e) => e.target.style.borderColor = 'var(--primary)'} onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}>
                    <option value="Retail Pharmacy & Medical Store">Retail Pharmacy & Medical Store</option>
                    <option value="Restaurant / Cafe / QSR / Cloud Kitchen">Restaurant / Cafe / QSR / Cloud Kitchen</option>
                    <option value="Customized Billing (Retail / Wholesale / Enterprise)">Customized Billing (Retail / Wholesale / Enterprise)</option>
                    <option value="Polyclinic / Clinic CRM">Polyclinic / Clinic CRM</option>
                    <option value="Pathology Diagnostic Lab">Pathology Diagnostic Lab</option>
                    <option value="Multi-Store Chain / Franchise">Multi-Store Chain / Franchise</option>
                  </select>
                  <div style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#64748b' }}>
                    ▼
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary"
                style={{ 
                padding: '1rem', width: '100%', fontSize: '1.1rem', marginTop: '1rem', display: 'flex', gap: '0.5rem', opacity: submitting ? 0.7 : 1
              }}>
                {submitting ? 'Scheduling...' : 'Schedule My Demo'}
              </button>

              {successMessage && (
                <p style={{ color: 'var(--primary-dark)', backgroundColor: 'var(--primary-light)', padding: '0.85rem 1rem', borderRadius: '8px', margin: 0, fontSize: '0.95rem' }}>
                  {successMessage}
                </p>
              )}

              {errorMessage && (
                <p style={{ color: '#991b1b', backgroundColor: '#fee2e2', padding: '0.85rem 1rem', borderRadius: '8px', margin: 0, fontSize: '0.95rem' }}>
                  {errorMessage}
                </p>
              )}
              
              <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                By submitting this form, you agree to our <Link to="/terms" style={{ color: 'var(--primary)' }}>Terms</Link> and <Link to="/privacy" style={{ color: 'var(--primary)' }}>Privacy Policy</Link>.
              </p>
            </form>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default Demo;
