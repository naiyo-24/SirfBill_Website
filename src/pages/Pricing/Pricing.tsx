import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

type CycleKey = '1_MONTH' | '3_MONTHS' | '6_MONTHS' | '12_MONTHS';

interface BillingCycleBreakup {
  cycle?: CycleKey;
  label?: string;
  duration_days?: number;
  original_price?: number;
  discount_percent?: number;
  discount_amount?: number;
  base_price?: number;
  gst_rate?: number;
  gst_amount?: number;
  total_price: number;
  badge?: string;
  is_popular?: boolean;
}

interface DetailedEdition {
  id: string;
  name: string;
  icon: string;
  iconBg: string;
  description: string;
  features: string[];
  color: string;
  recommended?: boolean;
  contact_required?: boolean;
  billing_cycles?: BillingCycleBreakup[];
}

const CYCLE_OPTIONS: { key: CycleKey; label: string; tag?: string }[] = [
  { key: '1_MONTH', label: '1 Month' },
  { key: '3_MONTHS', label: '3 Months' },
  { key: '6_MONTHS', label: '6 Months', tag: 'Save' },
  { key: '12_MONTHS', label: '12 Months', tag: 'Best Value' },
];

const fallbackEditions: DetailedEdition[] = [
  {
    id: 'medicine',
    name: 'Pharmacy Edition',
    icon: '💊',
    iconBg: '#dcfce7',
    description: 'Specialized for retail medical stores, chemists, and pharmacies.',
    features: [
      'GST Ready Medicine Billing',
      'Batch & Expiry Date Tracking',
      'Salt Substitute Suggestion Engine',
      'Automated Supplier Returns',
      'Email & WhatsApp Support',
    ],
    recommended: true,
    color: 'var(--primary)',
    billing_cycles: [
      { cycle: '1_MONTH', label: '1 Month', duration_days: 30, base_price: 299, gst_rate: 18, gst_amount: 54, total_price: 353 },
      { cycle: '3_MONTHS', label: '3 Months', duration_days: 90, base_price: 897, gst_rate: 18, gst_amount: 161, total_price: 1058 },
      { cycle: '6_MONTHS', label: '6 Months', duration_days: 180, discount_percent: 10, base_price: 1614, gst_rate: 18, gst_amount: 291, total_price: 1905, badge: '10% Off' },
      { cycle: '12_MONTHS', label: '12 Months', duration_days: 365, discount_percent: 15, base_price: 3050, gst_rate: 18, gst_amount: 549, total_price: 3599, badge: '15% Off • Best Value' },
    ],
  },
  {
    id: 'restaurant',
    name: 'Restaurant Edition',
    icon: '🍽️',
    iconBg: '#fef3c7',
    description: 'Engineered for cafes, dine-in restaurants, and quick service food joints.',
    features: [
      'Table & Floor Management',
      'Instant Kitchen KOT Printing',
      'Split Bill & Multi-Payment',
      'Recipe & Ingredient Inventory',
      'Priority Phone Support',
    ],
    recommended: true,
    color: '#d97706',
    billing_cycles: [
      { cycle: '1_MONTH', label: '1 Month Pro', duration_days: 30, original_price: 299, discount_percent: 0, discount_amount: 0, base_price: 299, gst_rate: 18, gst_amount: 54, total_price: 353 },
      { cycle: '3_MONTHS', label: '3 Months Pro', duration_days: 90, original_price: 897, discount_percent: 0, discount_amount: 0, base_price: 897, gst_rate: 18, gst_amount: 161, total_price: 1058, is_popular: true, badge: 'Most Popular' },
      { cycle: '6_MONTHS', label: '6 Months Pro', duration_days: 180, original_price: 1794, discount_percent: 5, discount_amount: 90, base_price: 1704, gst_rate: 18, gst_amount: 307, total_price: 2011, badge: 'Save 5%' },
      { cycle: '12_MONTHS', label: '1 Year Pro', duration_days: 365, original_price: 3588, discount_percent: 10, discount_amount: 359, base_price: 3229, gst_rate: 18, gst_amount: 581, total_price: 3810, badge: 'Best Value • 10% Off' },
    ],
  },
  {
    id: 'custom',
    name: 'Custom Enterprise',
    icon: '⚙️',
    iconBg: '#f3e8ff',
    description: 'Fully customizable billing software tailored to your specific business logic.',
    features: [
      'Drag-and-Drop Invoice Designer',
      'Custom Fields (IMEI, Warranty, Serials)',
      'Multi-Store & Centralized Sync',
      'REST APIs & ERP Connectors',
      '24/7 Dedicated Account Manager',
    ],
    recommended: false,
    contact_required: true,
    color: '#9333ea',
  },
];

const formatCurrency = (val?: number) =>
  typeof val === 'number' ? `₹${val.toLocaleString('en-IN')}` : '—';

const normalizeCycleKey = (cycle: BillingCycleBreakup, idx: number): CycleKey => {
  if (cycle.cycle) return cycle.cycle;
  const label = (cycle.label || '').toLowerCase();
  if (label.includes('12') || label.includes('year')) return '12_MONTHS';
  if (label.includes('6')) return '6_MONTHS';
  if (label.includes('3')) return '3_MONTHS';
  if (label.includes('1')) return '1_MONTH';
  return CYCLE_OPTIONS[idx]?.key || '12_MONTHS';
};

const Pricing = () => {
  const [searchParams] = useSearchParams();
  const selectedPlan = searchParams.get('plan');
  const [editions, setEditions] = useState<DetailedEdition[]>(fallbackEditions);
  const [selectedCycle, setSelectedCycle] = useState<CycleKey>('12_MONTHS');

  useEffect(() => {
    let active = true;
    const loadDetailedPricing = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/pricing/detailed`);
        if (!res.ok) return;
        const data = await res.json();

        const nextEditions: DetailedEdition[] = [];
        if (data?.medicine) {
          nextEditions.push({
            id: 'medicine',
            icon: '💊',
            iconBg: '#dcfce7',
            name: data.medicine.name || 'Pharmacy Edition',
            description: data.medicine.description || fallbackEditions[0].description,
            features: data.medicine.features || fallbackEditions[0].features,
            color: 'var(--primary)',
            recommended: true,
            billing_cycles: data.medicine.billing_cycles || fallbackEditions[0].billing_cycles,
          });
        }
        if (data?.restaurant) {
          nextEditions.push({
            id: 'restaurant',
            icon: '🍽️',
            iconBg: '#fef3c7',
            name: data.restaurant.name || 'Restaurant Edition',
            description: data.restaurant.description || fallbackEditions[1].description,
            features: data.restaurant.features || fallbackEditions[1].features,
            color: '#d97706',
            recommended: true,
            billing_cycles: data.restaurant.billing_cycles || fallbackEditions[1].billing_cycles,
          });
        }
        if (data?.custom) {
          nextEditions.push({
            id: 'custom',
            icon: '⚙️',
            iconBg: '#f3e8ff',
            name: data.custom.name || 'Custom Enterprise',
            description: data.custom.description || fallbackEditions[2].description,
            features: data.custom.features || fallbackEditions[2].features,
            color: '#9333ea',
            recommended: false,
            contact_required: true,
          });
        }

        if (active && nextEditions.length > 0) {
          setEditions(nextEditions);
        }
      } catch {
        // Keep fallback editions if backend is offline
      }
    };

    loadDetailedPricing();
    return () => {
      active = false;
    };
  }, []);

  const visiblePlans = selectedPlan
    ? editions.filter((plan) => plan.id === selectedPlan || (selectedPlan === 'medical' && plan.id === 'medicine'))
    : editions;
  const selectedPlanName = selectedPlan ? visiblePlans[0]?.name : undefined;

  return (
    <div style={{ backgroundColor: 'var(--background)' }}>
      {/* Header Section */}
      <section
        style={{
          padding: '5.5rem 0 4.5rem',
          background: 'linear-gradient(180deg, #f0fdf4 0%, #ffffff 100%)',
          textAlign: 'center',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary-dark)',
              padding: '0.45rem 1.1rem',
              borderRadius: '50px',
              fontWeight: 700,
              fontSize: '0.85rem',
              marginBottom: '1.5rem',
              border: '1px solid rgba(34, 197, 94, 0.25)',
            }}
          >
            <span style={{ backgroundColor: 'var(--primary)', color: 'white', borderRadius: '50%', width: '16px', height: '16px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>✓</span>
            Transparent Pricing
          </div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.25rem)', marginBottom: '1rem', color: '#0f172a', letterSpacing: '-0.02em' }}>
            {selectedPlanName
              ? `${selectedPlanName} Pricing`
              : <>Choose the Right Edition for<br /><span style={{ color: 'var(--primary)' }}>Your Business</span></>}
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', maxWidth: '680px', margin: '0 auto 2.25rem' }}>
            No hidden charges. Compare 1 Month, 3 Months, 6 Months, and 12 Months plans with complete GST breakup.
          </p>

          {/* Billing Cycle Selector */}
          <div
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.35rem',
              padding: '0.4rem',
              backgroundColor: '#ffffff',
              borderRadius: '999px',
              border: '1px solid var(--border)',
              boxShadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
            }}
          >
            {CYCLE_OPTIONS.map((opt) => {
              const isActive = selectedCycle === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setSelectedCycle(opt.key)}
                  style={{
                    padding: '0.6rem 1.35rem',
                    borderRadius: '999px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    fontFamily: 'inherit',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                    color: isActive ? '#ffffff' : 'var(--text-secondary)',
                    boxShadow: isActive ? '0 4px 12px rgba(34, 197, 94, 0.28)' : 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {opt.label}
                  {opt.tag && (
                    <span
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        padding: '2px 7px',
                        borderRadius: '999px',
                        backgroundColor: isActive ? 'rgba(255,255,255,0.22)' : '#dcfce7',
                        color: isActive ? '#ffffff' : 'var(--primary-dark)',
                      }}
                    >
                      {opt.tag}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section style={{ padding: '4.5rem 0 6rem' }}>
        <div className="container">
          {selectedPlan && visiblePlans.length === 0 && (
            <p className="pricing-selection-error">That pricing option could not be found. Browse all available editions below.</p>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', alignItems: 'stretch' }}>
            {(visiblePlans.length > 0 ? visiblePlans : editions).map((plan, idx) => {
              const cycles = plan.billing_cycles || [];
              const activeBreakup =
                cycles.find((c, i) => normalizeCycleKey(c, i) === selectedCycle) || cycles[cycles.length - 1];

              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderRadius: '20px',
                    padding: '2.25rem 2rem',
                    border: plan.recommended ? `2px solid ${plan.color}` : '1px solid var(--border)',
                    borderTop: `5px solid ${plan.color}`,
                    boxShadow: plan.recommended
                      ? '0 24px 48px -12px rgba(217, 119, 6, 0.18)'
                      : '0 10px 30px -10px rgba(15, 23, 42, 0.07)',
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  {plan.recommended && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '-15px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        backgroundColor: plan.color,
                        color: 'white',
                        padding: '0.4rem 1.25rem',
                        borderRadius: '50px',
                        fontWeight: 800,
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        boxShadow: '0 6px 14px rgba(217, 119, 6, 0.3)',
                      }}
                    >
                      Most Popular
                    </div>
                  )}

                  {/* Card Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', marginBottom: '0.85rem' }}>
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '12px',
                        backgroundColor: plan.iconBg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.4rem',
                        flexShrink: 0,
                      }}
                    >
                      {plan.icon}
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.35rem', margin: 0, color: '#0f172a' }}>{plan.name}</h3>
                    </div>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', minHeight: '46px', fontSize: '0.95rem' }}>
                    {plan.description}
                  </p>

                  {/* Price & Breakup Box */}
                  {plan.contact_required ? (
                    <div
                      style={{
                        marginBottom: '1.5rem',
                        padding: '1.25rem',
                        borderRadius: '14px',
                        background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
                        border: '1px solid #e9d5ff',
                      }}
                    >
                      <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a' }}>Contact Us</div>
                      <div style={{ fontSize: '0.88rem', color: '#6b21a8', marginTop: '0.35rem', fontWeight: 500 }}>
                        Tailored pricing based on your billing type, outlets &amp; workflow requirements.
                      </div>
                    </div>
                  ) : activeBreakup && (
                    <div
                      style={{
                        marginBottom: '1.5rem',
                        padding: '1.2rem',
                        borderRadius: '14px',
                        backgroundColor: '#f8fafc',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                          <span style={{ fontSize: '2.45rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>
                            {formatCurrency(activeBreakup.total_price)}
                          </span>
                          {typeof activeBreakup.original_price === 'number' && activeBreakup.discount_percent ? (
                            <span style={{ fontSize: '1rem', color: '#94a3b8', textDecoration: 'line-through', fontWeight: 600 }}>
                              {formatCurrency(activeBreakup.original_price)}
                            </span>
                          ) : null}
                        </div>
                        {activeBreakup.discount_percent ? (
                          <span
                            style={{
                              fontSize: '0.72rem',
                              fontWeight: 800,
                              padding: '3px 9px',
                              borderRadius: '999px',
                              backgroundColor: '#dcfce7',
                              color: '#166534',
                            }}
                          >
                            SAVE {activeBreakup.discount_percent}%
                          </span>
                        ) : null}
                      </div>

                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                        {activeBreakup.label || CYCLE_OPTIONS.find((o) => o.key === selectedCycle)?.label} • Incl. {activeBreakup.gst_rate ?? 18}% GST
                      </div>

                      <div
                        style={{
                          marginTop: '0.85rem',
                          paddingTop: '0.75rem',
                          borderTop: '1px dashed #cbd5e1',
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          gap: '0.5rem',
                          fontSize: '0.82rem',
                        }}
                      >
                        <div>
                          <span style={{ color: 'var(--text-secondary)' }}>Base Price: </span>
                          <strong style={{ color: '#0f172a' }}>{formatCurrency(activeBreakup.base_price)}</strong>
                        </div>
                        <div>
                          <span style={{ color: 'var(--text-secondary)' }}>GST ({activeBreakup.gst_rate ?? 18}%): </span>
                          <strong style={{ color: '#0f172a' }}>{formatCurrency(activeBreakup.gst_amount)}</strong>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* All 4 Billing Cycles */}
                  {!plan.contact_required && cycles.length > 0 && (
                    <div style={{ marginBottom: '1.75rem' }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text-secondary)', marginBottom: '0.6rem' }}>
                        All Billing Cycles
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        {cycles.map((c, cIdx) => {
                          const key = normalizeCycleKey(c, cIdx);
                          const isSelected = key === selectedCycle;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setSelectedCycle(key)}
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '0.6rem 0.85rem',
                                borderRadius: '10px',
                                border: isSelected ? `1.5px solid ${plan.color}` : '1px solid var(--border)',
                                backgroundColor: isSelected ? '#ffffff' : '#f8fafc',
                                boxShadow: isSelected ? '0 2px 8px rgba(15, 23, 42, 0.06)' : 'none',
                                cursor: 'pointer',
                                textAlign: 'left',
                                fontFamily: 'inherit',
                                transition: 'all 0.15s ease',
                              }}
                            >
                              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#1e293b', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                                <span
                                  style={{
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    backgroundColor: isSelected ? plan.color : '#cbd5e1',
                                    display: 'inline-block',
                                  }}
                                />
                                {c.label || CYCLE_OPTIONS[cIdx]?.label}
                                {c.badge ? (
                                  <span
                                    style={{
                                      fontSize: '0.68rem',
                                      color: plan.color,
                                      fontWeight: 700,
                                      backgroundColor: `${plan.color}15`,
                                      padding: '1px 6px',
                                      borderRadius: '6px',
                                    }}
                                  >
                                    {c.badge}
                                  </span>
                                ) : null}
                              </span>
                              <span style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f172a' }}>
                                {formatCurrency(c.total_price)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Features */}
                  <div style={{ flexGrow: 1, marginBottom: '2rem' }}>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                      {plan.features.map((feature, fIdx) => (
                        <li key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', color: '#334155', fontSize: '0.93rem' }}>
                          <span
                            style={{
                              color: plan.color,
                              fontWeight: 'bold',
                              backgroundColor: `${plan.color}15`,
                              width: '20px',
                              height: '20px',
                              borderRadius: '50%',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '0.75rem',
                              flexShrink: 0,
                            }}
                          >
                            ✓
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={plan.contact_required ? '/contact' : '/demo'}
                    className="btn"
                    style={{
                      backgroundColor: plan.recommended ? plan.color : '#0f172a',
                      color: 'white',
                      width: '100%',
                      padding: '0.95rem',
                      fontWeight: 700,
                      borderRadius: '10px',
                      textAlign: 'center',
                      boxShadow: plan.recommended ? '0 8px 20px rgba(217, 119, 6, 0.25)' : '0 6px 16px rgba(15, 23, 42, 0.12)',
                    }}
                  >
                    {plan.contact_required ? 'Contact Sales →' : 'Get Started →'}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
