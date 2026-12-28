import { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { GradientText } from '@animate-ui/react/primitives/texts/gradient';
import { LandingNav } from './components/LandingNav';
import { SignInDialog } from './components/SignInDialog';
import RotatingText from './components/RotatingText';
import ScrollExpand from './components/ScrollExpand';
import StarBorder from './components/StarBorder';
import {
  getAgents,
  getRuns,
  getTickets,
  simulateEmail,
  toggleAgent,
} from './api/client';
import './App.css';

function App() {
  const [path, setPath] = useState(() => window.location.pathname);
  const [token, setToken] = useState(() => sessionStorage.getItem('sp_token') || '');
  const [tokenInput, setTokenInput] = useState('');
  const [tickets, setTickets] = useState([]);
  const [runs, setRuns] = useState([]);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [stubAgents, setStubAgents] = useState([]);
  const [addOpen, setAddOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newType, setNewType] = useState('Email Triage');

  const [sender, setSender] = useState('customer@example.com');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  async function loadAll(activeToken) {
    setLoading(true);
    setError('');
    try {
      const [t, r, a] = await Promise.all([
        getTickets(activeToken),
        getRuns(activeToken),
        getAgents(activeToken),
      ]);
      setTickets(t);
      setRuns(r);
      setAgents(a);
    } catch (err) {
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      loadAll(token);
    }
  }, [token]);

  function handleLogin(e) {
    e.preventDefault();
    const trimmed = tokenInput.trim();
    if (!trimmed) return;
    sessionStorage.setItem('sp_token', trimmed);
    setToken(trimmed);
    setTokenInput('');
    navigate('/dashboard');
  }

  function handleLogout() {
    sessionStorage.removeItem('sp_token');
    setToken('');
    setTickets([]);
    setRuns([]);
    setAgents([]);
    navigate('/login');
  }

  async function handleSimulate(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await simulateEmail({ sender, subject, body }, token);
      setSubject('');
      setBody('');
      await loadAll(token);
    } catch (err) {
      setError(err.message || 'Simulation failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleToggleAgent(name, enabled) {
    setError('');
    try {
      await toggleAgent(name, enabled, token);
      await loadAll(token);
    } catch (err) {
      setError(err.message || 'Failed to update agent');
    }
  }

  function navigate(to) {
    window.history.pushState({}, '', to);
    setPath(to);
  }

  if (path === '/') {
    const howItWorks = [
      {
        step: '01',
        title: 'Email arrives',
        desc: 'Unread inbox messages are fetched via the Gmail API, skipping automated and no-reply mail.',
      },
      {
        step: '02',
        title: 'Classified',
        desc: 'Keyword rules and Gemini classify intent, product, problem type, and confidence.',
      },
      {
        step: '03',
        title: 'Answered or escalated',
        desc: 'Policy-backed FAQs get a drafted reply; risky or low-confidence emails are escalated.',
      },
      {
        step: '04',
        title: 'You stay in control',
        desc: 'Every run, reply, and escalation is logged in Supabase and visible in the dashboard.',
      },
    ];

    const stack = ['React', 'FastAPI', 'Gemini', 'Supabase', 'Gmail API'];

    return (
      <MotionConfig reducedMotion="user">
        <div style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
          <LandingNav onNavigate={navigate} onOpenAuth={() => setAuthDialogOpen(true)} />
          <ScrollExpand
            src="/logo-light.mp4"
            mediaType="video"
            title="SupportPilot"
            scrollHint="Scroll to explore"
            useWindowScroll
          >
            <div style={{ maxWidth: 640, marginTop: '20rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  gap: '0.45rem',
                  marginBottom: '2.25rem',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                }}
              >
                <span>Your AI</span>
                <span
                  style={{
                    display: 'inline-flex',
                    justifyContent: 'center',
                    width: '8.2em',
                    padding: '0.1em 0.35em',
                    borderRadius: '0.2em',
                    backgroundColor: '#7C6CFF',
                    color: '#ffffff',
                    overflow: 'hidden',
                  }}
                >
                  <RotatingText
                    texts={['agent', 'assistant', 'support desk', 'teammate']}
                    effect="slide"
                    direction="up"
                    highlight={false}
                    splitBy="words"
                    rotationInterval={2000}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  />
                </span>
                <span>, always on.</span>
              </div>
              <h1
                style={{
                  fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
                  lineHeight: 1.1,
                  fontWeight: 700,
                  margin: '0 0 1rem',
                  letterSpacing: '-0.02em',
                }}
              >
                <GradientText
                  text="Your agents, always visible."
                />
              </h1>
              <p
                style={{
                  fontSize: '1.1rem',
                  lineHeight: 1.6,
                  color: 'rgba(255, 255, 255, 0.85)',
                  margin: 0,
                }}
              >
                SupportPilot watches your AI agents as they work — see every decision,
                every escalation, in one place.
              </p>
            </div>
          </ScrollExpand>

          {/* 1. How it works */}
          <section
            id="how-it-works"
            style={{
              maxWidth: 1100,
              margin: '0 auto',
              padding: '5rem 2rem',
            }}
          >
            <h2
              style={{
                fontSize: 'clamp(1.6rem, 3vw, 2.1rem)',
                fontWeight: 700,
                margin: '0 0 0.5rem',
                letterSpacing: '-0.02em',
              }}
            >
              How it works
            </h2>
            <p style={{ margin: '0 0 2rem', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              A simple four-step pipeline from inbox to resolution.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1rem',
              }}
            >
              {howItWorks.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    padding: '1.25rem',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'var(--primary)',
                      marginBottom: '0.5rem',
                      letterSpacing: '0.06em',
                    }}
                  >
                    {item.step}
                  </div>
                  <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.05rem', fontWeight: 600 }}>
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.55 }}>
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* 2. Built with */}
          <section
            id="built-with"
            style={{
              maxWidth: 1100,
              margin: '0 auto',
              padding: '2.5rem 2rem',
              borderTop: '1px solid var(--border)',
              borderBottom: '1px solid var(--border)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--text-muted)',
                marginBottom: '1rem',
              }}
            >
              Built with
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '0.65rem',
              }}
            >
              {stack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    padding: '0.4rem 0.9rem',
                    borderRadius: 999,
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--surface)',
                    fontSize: '0.88rem',
                    fontWeight: 500,
                    color: 'var(--text)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* 3. Why escalation matters */}
          <section
            id="why-escalation"
            style={{
              maxWidth: 1100,
              margin: '0 auto',
              padding: '5rem 2rem',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ maxWidth: 680, marginBottom: '2rem' }}
            >
              <h2
                style={{
                  fontSize: 'clamp(1.6rem, 3vw, 2.1rem)',
                  fontWeight: 700,
                  margin: '0 0 0.75rem',
                  letterSpacing: '-0.02em',
                }}
              >
                Why escalation matters
              </h2>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.6 }}>
                Automation should never guess on refunds, legal threats, or damaged orders.
                SupportPilot answers only what is clearly supported by your FAQ and holds everything
                risky for a human to review.
              </p>
            </motion.div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1rem',
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid rgba(34, 197, 94, 0.3)',
                  borderRadius: 12,
                  padding: '1.25rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.75rem',
                  }}
                >
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                    FAQ Email
                  </span>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: '#22C55E',
                      padding: '0.2rem 0.6rem',
                      borderRadius: 999,
                      backgroundColor: 'rgba(34, 197, 94, 0.12)',
                    }}
                  >
                    ● Auto-replied
                  </span>
                </div>
                <p style={{ margin: '0 0 0.5rem', fontWeight: 600, fontSize: '0.95rem' }}>
                  &ldquo;How long does delivery take?&rdquo;
                </p>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                  Matched in <code>business.md</code> → replied instantly with delivery policy and
                  logged in Supabase.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid rgba(245, 158, 11, 0.35)',
                  borderRadius: 12,
                  padding: '1.25rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.75rem',
                  }}
                >
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                    Risky Email (Refund / Legal / Damage)
                  </span>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: '#F59E0B',
                      padding: '0.2rem 0.6rem',
                      borderRadius: 999,
                      backgroundColor: 'rgba(245, 158, 11, 0.12)',
                    }}
                  >
                    ● Held for human
                  </span>
                </div>
                <p style={{ margin: '0 0 0.5rem', fontWeight: 600, fontSize: '0.95rem' }}>
                  &ldquo;My item arrived damaged and I want a refund.&rdquo;
                </p>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                  No auto-reply sent → marked <code>awaiting_human</code> so you can review and
                  respond safely.
                </p>
              </motion.div>
            </div>
          </section>

          {/* 4. Final CTA */}
          <section
            style={{
              maxWidth: 720,
              margin: '0 auto',
              padding: '4rem 2rem 6rem',
              textAlign: 'center',
              borderTop: '1px solid var(--border)',
            }}
          >
            <h2
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: 700,
                margin: '0 0 0.75rem',
                letterSpacing: '-0.02em',
              }}
            >
              Ready to try the dashboard?
            </h2>
            <p style={{ margin: '0 0 1.75rem', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              A personal project exploring reliable, human-in-the-loop AI email support.
            </p>
            <StarBorder
              color="#7C6CFF"
              trailColor="#ffffff"
              duration={4}
              radius={10}
              glow={0.6}
              hover="lap"
              clickPulse
              theme="dark"
              onClick={() => setAuthDialogOpen(true)}
            >
              Get started →
            </StarBorder>
          </section>

          <SignInDialog
            open={authDialogOpen}
            onOpenChange={setAuthDialogOpen}
            onGoogleContinue={() => navigate('/dashboard')}
            tokenInput={tokenInput}
            setTokenInput={setTokenInput}
            onSubmitToken={handleLogin}
          />
        </div>
      </MotionConfig>
    );
  }

  if (path === '/login' || !token) {
    return (
      <main
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 420,
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 14,
            padding: '2rem',
          }}
        >
          <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.5rem' }}>
            Sign in to SupportPilot
          </h1>
          <p
            style={{
              margin: '0 0 1.5rem',
              color: 'var(--text-muted)',
              fontSize: '0.95rem',
            }}
          >
            Continue to your support agent dashboard.
          </p>

          <button
            type="button"
            onClick={() => navigate('/dashboard')}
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

          <form onSubmit={handleLogin} style={{ display: 'grid', gap: '0.75rem' }}>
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
        </div>
      </main>
    );
  }

  function handleAddAgent(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    setStubAgents((prev) => [
      ...prev,
      {
        id: `stub-${Date.now()}`,
        name: newName.trim(),
        description: newDesc.trim() || `${newType} placeholder agent`,
        type: newType,
      },
    ]);
    setNewName('');
    setNewDesc('');
    setNewType('Email Triage');
    setAddOpen(false);
  }

  const isPaused = ['classify', 'respond'].some((name) => {
    const found = agents.find((a) => a.agent === name);
    return found && found.enabled === false;
  });

  return (
    <MotionConfig reducedMotion="user">
      <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg)' }}>
        <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.9rem 2rem',
          borderBottom: '1px solid var(--border)',
          backgroundColor: 'var(--surface)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.55rem',
            fontWeight: 700,
            fontSize: '1.1rem',
            letterSpacing: '-0.01em',
          }}
        >
          {/* TODO: Swap to /logo-dark.mp4 for dark mode once the dark-mode video is ready */}
          <video
            src="/logo-light.mp4"
            autoPlay
            loop
            muted
            playsInline
            width={28}
            height={28}
            style={{ borderRadius: 6, objectFit: 'cover', display: 'block' }}
          />
          <span>SupportPilot</span>
        </div>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '1rem', position: 'relative' }}>
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text)',
              fontSize: '0.9rem',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            Dashboard
          </button>
          <a
            href="/dashboard"
            target="_blank"
            rel="noreferrer"
            title="Open in new tab"
            style={{
              color: 'var(--text-muted)',
              textDecoration: 'none',
              fontSize: '0.85rem',
            }}
          >
            ↗ New tab
          </a>
          <button
            type="button"
            onClick={() => loadAll(token)}
            disabled={loading}
            title="Refresh"
            style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              color: 'var(--text-muted)',
              borderRadius: 8,
              padding: '0.35rem 0.65rem',
              fontSize: '0.85rem',
              cursor: 'pointer',
            }}
          >
            ⚙ Settings
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            style={{
              background: 'rgba(124, 108, 255, 0.15)',
              border: '1px solid rgba(124, 108, 255, 0.35)',
              color: 'var(--text)',
              borderRadius: 999,
              padding: '0.35rem 0.85rem',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Account ▾
          </button>

          {menuOpen && (
            <div
              style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                marginTop: '0.5rem',
                width: 190,
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '0.5rem',
                zIndex: 20,
              }}
            >
              <div
                style={{
                  padding: '0.5rem 0.65rem',
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  borderBottom: '1px solid var(--border)',
                  marginBottom: '0.35rem',
                }}
              >
                Signed-in User (Placeholder)
              </div>
              <button
                type="button"
                onClick={handleLogout}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  background: 'none',
                  border: 'none',
                  color: '#F87171',
                  padding: '0.45rem 0.65rem',
                  borderRadius: 6,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                }}
              >
                Sign out
              </button>
            </div>
          )}
        </nav>
      </header>

      <main style={{ maxWidth: 1100, margin: '2rem auto', padding: '0 2rem' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={path}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
        {path.startsWith('/dashboard/agents/') ? (
          (() => {
            const agentId = path.replace('/dashboard/agents/', '');
            const isReal = agentId === 'email-agent';
            const stub = stubAgents.find((s) => s.id === agentId);

            return (
              <div>
                <button
                  type="button"
                  onClick={() => navigate('/dashboard')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--primary)',
                    cursor: 'pointer',
                    padding: 0,
                    marginBottom: '1rem',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                  }}
                >
                  ← Back to Dashboard
                </button>

                {!isReal ? (
                  <div
                    style={{
                      backgroundColor: 'var(--surface)',
                      border: '1px solid var(--border)',
                      borderRadius: 12,
                      padding: '2rem',
                      textAlign: 'center',
                    }}
                  >
                    <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.35rem' }}>
                      {stub ? stub.name : 'Placeholder Agent'}
                    </h1>
                    <p style={{ margin: 0, color: 'var(--text-muted)' }}>
                      This agent is a placeholder and isn&apos;t connected to a real backend pipeline yet.
                    </p>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gap: '1.5rem' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '1rem',
                      }}
                    >
                      <div>
                        <h1 style={{ margin: '0 0 0.25rem', fontSize: '1.5rem' }}>
                          SupportPilot Email Agent
                        </h1>
                        <span style={{ color: isPaused ? '#F59E0B' : '#22C55E', fontSize: '0.85rem' }}>
                          ● {isPaused ? 'Paused' : 'Active'}
                        </span>
                      </div>
                      <div style={{ display: 'flex', gap: '1rem' }}>
                        {['classify', 'respond'].map((name) => {
                          const found = agents.find((a) => a.agent === name);
                          const enabled = found ? found.enabled : true;
                          return (
                            <label key={name} style={{ fontSize: '0.9rem', cursor: 'pointer' }}>
                              <input
                                type="checkbox"
                                checked={enabled}
                                onChange={(e) => handleToggleAgent(name, e.target.checked)}
                              />{' '}
                              {name}
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {loading && <p style={{ color: 'var(--text-muted)' }}>Loading...</p>}
                    {error && <p style={{ color: '#F87171' }}>{error}</p>}

                    <section
                      style={{
                        backgroundColor: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: 12,
                        padding: '1.25rem',
                      }}
                    >
                      <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.05rem' }}>Simulate Email</h2>
                      <form onSubmit={handleSimulate} style={{ display: 'grid', gap: '0.5rem', maxWidth: 520 }}>
                        <input
                          type="email"
                          placeholder="Sender"
                          value={sender}
                          onChange={(e) => setSender(e.target.value)}
                          required
                          style={{
                            padding: '0.6rem 0.8rem',
                            borderRadius: 8,
                            border: '1px solid var(--border)',
                            background: 'var(--bg)',
                            color: 'var(--text)',
                          }}
                        />
                        <input
                          type="text"
                          placeholder="Subject"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          required
                          style={{
                            padding: '0.6rem 0.8rem',
                            borderRadius: 8,
                            border: '1px solid var(--border)',
                            background: 'var(--bg)',
                            color: 'var(--text)',
                          }}
                        />
                        <textarea
                          placeholder="Body"
                          rows={3}
                          value={body}
                          onChange={(e) => setBody(e.target.value)}
                          required
                          style={{
                            padding: '0.6rem 0.8rem',
                            borderRadius: 8,
                            border: '1px solid var(--border)',
                            background: 'var(--bg)',
                            color: 'var(--text)',
                          }}
                        />
                        <button
                          type="submit"
                          disabled={loading}
                          style={{
                            width: 'fit-content',
                            backgroundColor: 'var(--primary)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: 8,
                            padding: '0.6rem 1.1rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          Send Test Message
                        </button>
                      </form>
                    </section>

                    <section
                      style={{
                        backgroundColor: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: 12,
                        padding: '1.25rem',
                      }}
                    >
                      <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.05rem' }}>
                        Tickets ({tickets.length})
                      </h2>
                      {tickets.length === 0 ? (
                        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                          No tickets yet.
                        </p>
                      ) : (
                        <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'grid', gap: '0.4rem' }}>
                          {tickets.map((t) => (
                            <li key={t.id} style={{ fontSize: '0.9rem' }}>
                              <strong>{t.subject || '(no subject)'}</strong> — {t.sender}{' '}
                              <span style={{ color: 'var(--text-muted)' }}>[{t.status}]</span>
                              {t.escalation_reason ? ` (${t.escalation_reason})` : ''}
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>

                    <section
                      style={{
                        backgroundColor: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: 12,
                        padding: '1.25rem',
                      }}
                    >
                      <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.05rem' }}>
                        Agent Runs ({runs.length})
                      </h2>
                      {runs.length === 0 ? (
                        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                          No runs recorded yet.
                        </p>
                      ) : (
                        <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'grid', gap: '0.4rem' }}>
                          {runs.map((r) => (
                            <li key={r.id} style={{ fontSize: '0.9rem' }}>
                              <strong>{r.agent}</strong>: {r.status} ({r.decision}) — {r.duration_ms}ms
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  </div>
                )}
              </div>
            );
          })()
        ) : (
          <>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              {/* TODO: Swap to /logo-dark.mp4 for dark mode once the dark-mode video is ready */}
              <video
                src="/logo-light.mp4"
                autoPlay
                loop
                muted
                playsInline
                width={180}
                height={180}
                style={{
                  borderRadius: 20,
                  objectFit: 'cover',
                  display: 'block',
                  margin: '0 auto 1rem',
                }}
              />
              <h1 style={{ margin: '0 0 0.25rem', fontSize: '1.5rem' }}>Agents</h1>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Monitor your support automation pipelines.
              </p>
            </div>

        {loading && <p style={{ color: 'var(--text-muted)' }}>Loading...</p>}
        {error && <p style={{ color: '#F87171' }}>{error}</p>}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1rem',
          }}
        >
          <div
            className="sp-card"
            role="button"
            tabIndex={0}
            onClick={() => navigate('/dashboard/agents/email-agent')}
            onKeyDown={(e) => e.key === 'Enter' && navigate('/dashboard/agents/email-agent')}
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: 150,
              cursor: 'pointer',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.75rem',
                }}
              >
                <span style={{ fontWeight: 600, fontSize: '1rem' }}>
                  SupportPilot Email Agent
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.8rem',
                    color: isPaused ? '#F59E0B' : '#22C55E',
                  }}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: isPaused ? '#F59E0B' : '#22C55E',
                    }}
                  />
                  {isPaused ? 'Paused' : 'Active'}
                </span>
              </div>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                Reads unread Gmail, classifies with Gemini, and drafts policy-backed replies.
              </p>
            </div>

            <div
              style={{
                marginTop: '1.25rem',
                paddingTop: '0.75rem',
                borderTop: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
              }}
            >
              <span>Tickets</span>
              <strong style={{ color: 'var(--text)' }}>{tickets.length}</strong>
            </div>
          </div>

          {stubAgents.map((sa) => (
            <div
              key={sa.id}
              role="button"
              tabIndex={0}
              onClick={() => navigate(`/dashboard/agents/${sa.id}`)}
              onKeyDown={(e) => e.key === 'Enter' && navigate(`/dashboard/agents/${sa.id}`)}
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: 150,
                cursor: 'pointer',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.75rem',
                  }}
                >
                  <span style={{ fontWeight: 600, fontSize: '1rem' }}>{sa.name}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Placeholder
                  </span>
                </div>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  {sa.description}
                </p>
              </div>
              <div
                style={{
                  marginTop: '1.25rem',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                }}
              >
                <span>{sa.type}</span>
                <span>Not wired yet</span>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={() => setAddOpen(true)}
            style={{
              backgroundColor: 'transparent',
              border: '1px dashed var(--border)',
              borderRadius: 12,
              padding: '1.25rem',
              minHeight: 150,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              fontSize: '0.95rem',
              fontWeight: 600,
            }}
          >
            <span style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>+</span>
            Add agent
          </button>
        </div>
          </>
        )}
          </motion.div>
        </AnimatePresence>
      </main>

      {addOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            zIndex: 50,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 440,
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 14,
              padding: '1.5rem',
            }}
          >
            <h2 style={{ margin: '0 0 0.25rem', fontSize: '1.2rem' }}>Add agent</h2>
            <p style={{ margin: '0 0 1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Creates a placeholder card (not wired to a real backend pipeline yet).
            </p>
            <form onSubmit={handleAddAgent} style={{ display: 'grid', gap: '0.75rem' }}>
              <input
                type="text"
                placeholder="Agent name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                required
                style={{
                  padding: '0.65rem 0.85rem',
                  borderRadius: 8,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  color: 'var(--text)',
                }}
              />
              <input
                type="text"
                placeholder="Short description"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                style={{
                  padding: '0.65rem 0.85rem',
                  borderRadius: 8,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  color: 'var(--text)',
                }}
              />
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                style={{
                  padding: '0.65rem 0.85rem',
                  borderRadius: 8,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  color: 'var(--text)',
                }}
              >
                <option value="Email Triage">Email Triage (Stub)</option>
                <option value="Billing Escalation">Billing Escalation (Stub)</option>
                <option value="FAQ Responder">FAQ Responder (Stub)</option>
              </select>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setAddOpen(false)}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--border)',
                    color: 'var(--text-muted)',
                    borderRadius: 8,
                    padding: '0.6rem 1rem',
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    backgroundColor: 'var(--primary)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 8,
                    padding: '0.6rem 1rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Create placeholder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
    </MotionConfig>
  );
}

export default App;
