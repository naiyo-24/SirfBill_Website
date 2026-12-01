import { useEffect, useState } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

interface PolicySection {
  id?: string | number;
  number?: string | number;
  title?: string;
  heading?: string;
  content?: string | string[];
  body?: string;
  description?: string;
  items?: string[];
  points?: string[];
  bullets?: string[];
}

interface PolicyDocument {
  title?: string;
  last_updated?: string;
  effective_date?: string;
  updated_at?: string;
  company?: string;
  summary?: string;
  introduction?: string;
  sections?: PolicySection[];
  clauses?: PolicySection[];
}

interface LegalPolicyPageProps {
  endpoint: string;
  fallbackTitle: string;
}

const LegalPolicyPage = ({ endpoint, fallbackTitle }: LegalPolicyPageProps) => {
  const [policy, setPolicy] = useState<PolicyDocument | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const fetchPolicy = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_BASE_URL}${endpoint}`);
        if (!res.ok) {
          throw new Error(`Failed to load ${fallbackTitle} (${res.status})`);
        }
        const data = (await res.json()) as PolicyDocument;
        if (active) {
          setPolicy(data);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load policy document.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchPolicy();
    return () => {
      active = false;
    };
  }, [endpoint, fallbackTitle]);

  const title = policy?.title || fallbackTitle;
  const lastUpdated = policy?.last_updated || policy?.effective_date || policy?.updated_at || 'December 1, 2026';
  const intro = policy?.summary || policy?.introduction;
  const blocks = policy?.sections || policy?.clauses || [];

  return (
    <div style={{ backgroundColor: 'var(--background)' }}>
      <section style={{ padding: '6rem 0', backgroundColor: '#ffffff', borderBottom: '1px solid var(--border)', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', color: '#0f172a', marginBottom: '1rem' }}>{title}</h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Last updated: {lastUpdated}
            {policy?.company ? ` • ${policy.company}` : ''}
          </p>
        </div>
      </section>

      <section style={{ padding: '4rem 0' }}>
        <div
          className="container"
          style={{
            maxWidth: '800px',
            backgroundColor: 'white',
            padding: '3rem',
            borderRadius: '12px',
            border: '1px solid var(--border)',
          }}
        >
          {loading && (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', margin: 0 }}>
              Loading {fallbackTitle}...
            </p>
          )}

          {!loading && error && (
            <p style={{ color: '#991b1b', backgroundColor: '#fee2e2', padding: '1rem', borderRadius: '8px', margin: 0 }}>
              {error}
            </p>
          )}

          {!loading && !error && (
            <>
              {intro && (
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '2rem' }}>
                  {intro}
                </p>
              )}

              {blocks.map((block, index) => {
                const heading = block.title || block.heading;
                const text = block.content || block.body || block.description;
                const listItems = block.items || block.points || block.bullets;

                return (
                  <div key={block.id ?? index} style={{ marginBottom: index === blocks.length - 1 ? 0 : '2rem' }}>
                    {heading && (
                      <h2 style={{ marginBottom: '0.75rem', color: '#0f172a', fontSize: '1.35rem' }}>
                        {heading}
                      </h2>
                    )}
                    {Array.isArray(text) ? (
                      text.map((paragraph, pIdx) => (
                        <p key={pIdx} style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                          {paragraph}
                        </p>
                      ))
                    ) : (
                      text && (
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: listItems?.length ? '0.75rem' : 0 }}>
                          {text}
                        </p>
                      )
                    )}
                    {listItems && listItems.length > 0 && (
                      <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>
                        {listItems.map((item, itemIdx) => (
                          <li key={itemIdx} style={{ marginBottom: '0.35rem' }}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default LegalPolicyPage;
