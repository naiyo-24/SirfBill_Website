import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

interface PlanPreview {
  id?: string;
  slug?: string;
  name: string;
  description?: string;
  desc?: string;
  price_annual?: number;
  price?: string | number;
  price_label?: string;
  contact_required?: boolean;
  features?: string[];
  recommended?: boolean;
  is_popular?: boolean;
  color?: string;
}

const fallbackPlans: PlanPreview[] = [
  {
    id: 'medicine',
    name: 'Pharmacy Edition',
    price_annual: 3599,
    description: 'Specialized for retail medical stores, chemists, and pharmacies.',
    features: ['GST Ready Medicine Billing', 'Batch & Expiry Date Alerts', 'Salt Substitute Suggestions', 'Automated Supplier Returns'],
    color: 'var(--primary)',
    recommended: true,
  },
  {
    id: 'restaurant',
    name: 'Restaurant Edition',
    price_annual: 3810,
    description: 'Engineered for cafes, restaurants, and food counters with KOTs.',
    features: ['Table Floor Map Management', 'Instant Kitchen KOT Printing', 'Split Bill & Fast Checkout', 'Recipe & Ingredient Tracking'],
    color: '#d97706',
    recommended: true,
  },
  {
    id: 'custom',
    name: 'Custom Enterprise',
    price_label: 'Contact Us',
    contact_required: true,
    description: 'Fully customizable billing software tailored to your workflows.',
    features: ['Custom Invoice Template Designer', 'Configurable Product & Custom Fields', 'Multi-Branch Centralized Sync', 'REST APIs & Dedicated Manager'],
    color: '#9333ea',
    recommended: false,
  },
];

const getPlanColor = (plan: PlanPreview, idx: number) => {
  if (plan.color) return plan.color;
  const key = (plan.id || plan.slug || plan.name).toLowerCase();
  if (key.includes('rest')) return '#d97706';
  if (key.includes('custom')) return '#9333ea';
  if (idx === 1) return '#d97706';
  if (idx === 2) return '#9333ea';
  return 'var(--primary)';
};

const PricingPreviewSection = () => {
  const [plans, setPlans] = useState<PlanPreview[]>(fallbackPlans);

  useEffect(() => {
    let active = true;
    const loadPlans = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/pricing/plans`);
        if (!res.ok) return;
        const data = await res.json();
        const list = Array.isArray(data) ? data : data?.plans;
        if (active && Array.isArray(list) && list.length > 0) {
          setPlans(list);
        }
      } catch {
        // Keep fallback plans if backend is offline
      }
    };
    loadPlans();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section style={{ padding: '6rem 0', backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', color: '#0f172a', marginBottom: '1rem' }}>Transparent Pricing</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            Simple, straightforward pricing tailored for pharmacies, restaurants, and custom businesses.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'center' }}>
          {plans.map((plan, idx) => {
            const color = getPlanColor(plan, idx);
            const isPopular = Boolean(plan.recommended || plan.is_popular);
            const isContact = Boolean(plan.contact_required || plan.price_label === 'Contact Us');
            const annualPrice = plan.price_annual ?? plan.price;
            const desc = plan.description || plan.desc || '';
            const features = plan.features || [];

            return (
              <div
                key={plan.id || plan.slug || idx}
                style={{
                  backgroundColor: 'var(--surface)',
                  borderRadius: '16px',
                  padding: '3rem 2rem',
                  border: isPopular ? `2px solid ${color}` : '1px solid var(--border)',
                  boxShadow: isPopular ? `0 20px 40px -10px ${color}30` : '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                  transform: isPopular ? 'scale(1.05)' : 'scale(1)',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  zIndex: isPopular ? 2 : 1,
                }}
              >
                {isPopular && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '-15px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      backgroundColor: color,
                      color: 'white',
                      padding: '0.5rem 1.5rem',
                      borderRadius: '50px',
                      fontWeight: 'bold',
                      fontSize: '0.85rem',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                    }}
                  >
                    Most Popular
                  </div>
                )}

                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#1e293b' }}>{plan.name}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', minHeight: '48px' }}>{desc}</p>

                <div style={{ marginBottom: '2rem' }}>
                  {isContact ? (
                    <span style={{ fontSize: '2.25rem', fontWeight: '800', color: '#0f172a' }}>
                      {plan.price_label || 'Contact Us'}
                    </span>
                  ) : (
                    <>
                      <span style={{ fontSize: '3rem', fontWeight: '800', color: '#0f172a' }}>
                        ₹{Number(annualPrice).toLocaleString('en-IN')}
                      </span>
                      <span style={{ color: 'var(--text-secondary)' }}>/year</span>
                    </>
                  )}
                </div>

                <div style={{ flexGrow: 1 }}>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {features.map((feature, fIdx) => (
                      <li key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#334155' }}>
                        <span style={{ color, fontWeight: 'bold' }}>✓</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <Link
            to="/pricing"
            className="btn"
            style={{
              padding: '0.75rem 2rem',
              fontSize: '1rem',
              borderRadius: '50px',
              border: '1px solid var(--border)',
              backgroundColor: 'white',
              color: '#0f172a',
              fontWeight: 600,
            }}
          >
            View Detailed Pricing
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PricingPreviewSection;
