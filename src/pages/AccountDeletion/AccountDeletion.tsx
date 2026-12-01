import { useState, type FormEvent } from 'react';

const TARGET_EMAIL = 'services.naiyo@gmail.com';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

interface DeletionResponse {
  status: string;
  message: string;
  request_id: string;
  received_at: string;
}

const AccountDeletion = () => {
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || submitting) return;

    setSubmitting(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/account-deletion/request`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: trimmedEmail,
          reason: reason.trim(),
        }),
      });

      const data = (await response.json().catch(() => null)) as DeletionResponse | { detail?: string; message?: string } | null;

      if (!response.ok) {
        const detail =
          (data && 'detail' in data && data.detail) ||
          (data && 'message' in data && data.message) ||
          'Failed to submit account deletion request. Please try again.';
        throw new Error(detail);
      }

      setSuccessMessage(
        (data && 'message' in data && data.message) ||
          `Your account deletion request has been sent to ${TARGET_EMAIL}.`
      );
      setEmail('');
      setReason('');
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
    <div style={{ backgroundColor: 'var(--background)' }}>
      <section style={{ padding: '6rem 0', backgroundColor: '#ffffff', borderBottom: '1px solid var(--border)', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', color: '#0f172a', marginBottom: '1rem' }}>Account Deletion</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Last updated: October 2026</p>
        </div>
      </section>

      <section style={{ padding: '4rem 0' }}>
        <div className="container" style={{ maxWidth: '800px', backgroundColor: 'white', padding: '3rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
          <h2 style={{ marginBottom: '1rem', color: '#0f172a' }}>Requesting Deletion</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2rem' }}>
            To permanently delete your account and all associated data, enter your registered email address below. Your request will be sent directly to{' '}
            <a href={`mailto:${TARGET_EMAIL}`} style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>
              {TARGET_EMAIL}
            </a>
            .
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.5rem' }}>
            <div>
              <label htmlFor="delete-email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#0f172a' }}>
                Registered Email Address *
              </label>
              <input
                id="delete-email"
                type="email"
                required
                disabled={submitting}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                style={{
                  width: '100%',
                  padding: '0.85rem 1rem',
                  borderRadius: '8px',
                  border: '1px solid var(--border)',
                  fontSize: '1rem',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div>
              <label htmlFor="delete-reason" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#0f172a' }}>
                Reason for Deletion (Optional)
              </label>
              <textarea
                id="delete-reason"
                rows={3}
                disabled={submitting}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Let us know why you are leaving..."
                style={{
                  width: '100%',
                  padding: '0.85rem 1rem',
                  borderRadius: '8px',
                  border: '1px solid var(--border)',
                  fontSize: '1rem',
                  fontFamily: 'inherit',
                  resize: 'vertical',
                }}
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary"
                style={{ padding: '0.85rem 1.75rem', fontSize: '1rem', opacity: submitting ? 0.7 : 1 }}
              >
                {submitting ? 'Sending Request...' : 'Send Deletion Request →'}
              </button>
            </div>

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
          </form>

          <h2 style={{ marginBottom: '1rem', color: '#0f172a' }}>Data Retention</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Upon request, your data will be permanently wiped from our active servers within 7 days. Backups may retain encrypted fragments for up to 30 days before natural rotation.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AccountDeletion;
