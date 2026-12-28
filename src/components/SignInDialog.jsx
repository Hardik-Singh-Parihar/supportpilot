import { Dialog } from '@animate-ui/react/primitives/base-ui';

export function SignInDialog({
  open,
  onOpenChange,
  onGoogleContinue,
  tokenInput,
  setTokenInput,
  onSubmitToken,
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(6px)',
            zIndex: 60,
          }}
        />
        <Dialog.Viewport
          style={{
            position: 'fixed',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            zIndex: 70,
          }}
        >
          <Dialog.Popup
            from="top"
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: 420,
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 14,
              padding: '2rem',
              outline: 'none',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.55)',
            }}
          >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '0.5rem',
            }}
          >
            <Dialog.Title style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>
              Sign in to SupportPilot
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close"
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                fontSize: '1.25rem',
                lineHeight: 1,
                cursor: 'pointer',
                padding: '0.2rem',
              }}
            >
              ×
            </Dialog.Close>
          </div>
          <Dialog.Description
            style={{
              margin: '0 0 1.5rem',
              color: 'var(--text-muted)',
              fontSize: '0.95rem',
            }}
          >
            Continue to your support agent dashboard.
          </Dialog.Description>

          <button
            type="button"
            onClick={() => {
              onOpenChange(false);
              onGoogleContinue();
            }}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.6rem',
              backgroundColor: '#fff',
              color: '#111827',
              border: 'none',
              borderRadius: 10,
              padding: '0.75rem 1rem',
              fontSize: '0.95rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            Continue with Google
          </button>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              margin: '1.25rem 0',
              color: 'var(--text-muted)',
              fontSize: '0.8rem',
            }}
          >
            <span style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            or use API token
            <span style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          </div>

          <form
            onSubmit={(e) => {
              onSubmitToken(e);
              onOpenChange(false);
            }}
            style={{ display: 'grid', gap: '0.75rem' }}
          >
            <input
              type="password"
              placeholder="Enter API_TOKEN"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              required
              style={{
                padding: '0.7rem 0.85rem',
                borderRadius: 8,
                border: '1px solid var(--border)',
                background: 'var(--bg)',
                color: 'var(--text)',
                fontSize: '0.9rem',
              }}
            />
            <button
              type="submit"
              style={{
                backgroundColor: 'var(--primary)',
                color: '#fff',
                border: 'none',
                borderRadius: 8,
                padding: '0.7rem 1rem',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Sign In
            </button>
          </form>
        </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
