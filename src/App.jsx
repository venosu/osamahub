import { Fragment, useEffect, useRef, useState } from 'react'
import {
  ShieldCheck,
  Zap,
  RefreshCw,
  Users,
  Copy,
  Check,
  Lock,
  CheckCircle2,
  KeyRound,
  ExternalLink,
  ArrowLeft,
} from 'lucide-react'

/* ---------------- LOGO ----------------
   Brand logo from /public/logo.png */

function Logo({ size = 44 }) {
  return (
    <img
      src="/logo.png"
      width={size}
      height={size}
      className="logo-oh"
      alt="OsamaHub"
    />
  )
}

/* ---------------- NAVBAR ---------------- */

function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="nav-wrap">
      <nav className={`nav ${scrolled ? 'nav--squeezed' : ''}`}>
        <a href="#home" className="nav-logo">
          <Logo size={44} />
        </a>

        <div className="nav-links">
          <a href="#home" className="nav-link">Home</a>
          <a href="#features" className="nav-link">Features</a>
          <a href="#games" className="nav-link">Games</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#developers" className="nav-link">Developers</a>
        </div>

        <a href="/get-key" className="dash-btn">
          <KeyRound size={16} />
          <span className="dash-btn-text">Get Key</span>
        </a>
      </nav>
    </header>
  )
}

/* ---------------- BACKGROUND PARTICLES ----------------
   Slow-drifting faint dots on a fixed canvas — fills the empty
   space subtly without competing with the content. */

function Particles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let dots = []
    let raf = 0

    const seed = () => {
      // density scaled to viewport area, capped so big screens stay calm
      const count = Math.min(90, Math.round((width * height) / 22000))
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.6,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        a: Math.random() * 0.4 + 0.15,
      }))
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (const d of dots) {
        d.x += d.vx
        d.y += d.vy
        // wrap around edges
        if (d.x < -5) d.x = width + 5
        else if (d.x > width + 5) d.x = -5
        if (d.y < -5) d.y = height + 5
        else if (d.y > height + 5) d.y = -5

        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(185, 163, 255, ${d.a})`
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    if (reduce) {
      draw() // paint one static frame
      cancelAnimationFrame(raf)
    } else {
      raf = requestAnimationFrame(draw)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="particles-canvas" aria-hidden="true" />
}

/* ---------------- CURSOR GLOW ----------------
   A large soft radial glow that follows the pointer, matching the
   reference site. Hidden on touch / when the pointer leaves. */

function CursorGlow() {
  const glowRef = useRef(null)

  useEffect(() => {
    const el = glowRef.current
    if (!el) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    let raf = 0
    let x = 0
    let y = 0

    const move = (e) => {
      x = e.clientX
      y = e.clientY
      if (!raf) {
        raf = requestAnimationFrame(() => {
          el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
          el.style.opacity = '1'
          raf = 0
        })
      }
    }
    const leave = () => {
      el.style.opacity = '0'
    }

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', leave)
    }
  }, [])

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
}

/* ---------------- ICONS ---------------- */

function DiscordIcon({ size = 20 }) {
  return (
    <svg
      className="discord-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  )
}

/* ---------------- SECTION HEAD ----------------
   Kicker pill + gradient title + muted sub, centered (Lumen-style). */

function SectionHead({ kicker, title, sub }) {
  return (
    <div className="section-head">
      <span className="section-kicker">{kicker}</span>
      <h2 className="section-title">{title}</h2>
      <p className="section-sub">{sub}</p>
    </div>
  )
}

/* ---------------- HERO ---------------- */

const LOADER_LINE =
  'loadstring(game:HttpGet("https://raw.githubusercontent.com/cryjngblxxd/OsamaHub/refs/heads/main/Loader"))()'

function LoaderBox({ lpKey = 'KEY_HERE' }) {
  const [copied, setCopied] = useState(false)
  const script = `lp_key = "${lpKey}"\n${LOADER_LINE}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(script)
    } catch {
      // clipboard API unavailable — fall back to a hidden textarea
      const ta = document.createElement('textarea')
      ta.value = script
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="loader-wrap">
      <div className="loader-box">
        <div className="loader-head">
          <span className="loader-dots">
            <i /><i /><i />
          </span>
          <span className="loader-title">loader.lua</span>
          <button type="button" className="copy-btn" onClick={copy}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
        <pre className="loader-code">
          <code>
            <span className="tok-obj">lp_key</span>
            <span className="tok-p"> = </span>
            <span className="tok-str">"{lpKey}"</span>
            {'\n'}
            <span className="tok-fn">loadstring</span>
            <span className="tok-p">(</span>
            <span className="tok-obj">game</span>
            <span className="tok-p">:</span>
            <span className="tok-fn">HttpGet</span>
            <span className="tok-p">(</span>
            <span className="tok-str">"https://raw.githubusercontent.com/cryjngblxxd/OsamaHub/refs/heads/main/Loader"</span>
            <span className="tok-p">)</span>
            <span className="tok-p">)</span>
            <span className="tok-p">()</span>
          </code>
        </pre>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-badge">
        <span className="hero-badge-tag">New</span>
        #1 Script Hub
      </div>
      <h1 className="hero-title">
        Osama<span className="hero-title-pink">Hub</span>
      </h1>
      <p className="hero-sub">
        The most powerful hub out there. Fast, undetected and always updated —
        grab your key and start dominating.
      </p>
      <div className="hero-actions">
        <a href="/get-key" className="getkey-btn">
          Get Key
        </a>
        <a
          href="https://discord.gg/vJ7HbfTaMy"
          target="_blank"
          rel="noreferrer"
          className="ghost-btn discord-btn"
        >
          <DiscordIcon />
          Join Discord
        </a>
      </div>
      <LoaderBox />
    </section>
  )
}

/* ---------------- FEATURES ----------------
   Lumen-style cards: an illustrated "mock" area on top, body below.
   Each mock is lightweight CSS in our purple palette. */

// Undetected — a shield with a soft scanning pulse
function MockShield() {
  return (
    <div className="feature-mock">
      <div className="mock-center">
        <div className="mock-shield">
          <ShieldCheck size={44} strokeWidth={1.6} />
          <span className="mock-pulse" />
          <span className="mock-pulse mock-pulse--2" />
        </div>
      </div>
    </div>
  )
}

// Blazing Fast — a rising bar chart / speed meter
function MockSpeed() {
  return (
    <div className="feature-mock">
      <div className="mock-bars">
        <span style={{ height: '38%' }} />
        <span style={{ height: '58%' }} />
        <span style={{ height: '46%' }} />
        <span style={{ height: '76%' }} />
        <span style={{ height: '92%' }} />
      </div>
      <div className="mock-meter">
        <Zap size={14} strokeWidth={2.4} />
        <span>0.4ms inject</span>
      </div>
    </div>
  )
}

// Auto Updates — a stack of floating version plates
function MockUpdates() {
  return (
    <div className="feature-mock">
      <div className="mock-center">
        <div className="mock-stack">
          <span className="mock-plate mock-plate--1" />
          <span className="mock-plate mock-plate--2" />
          <span className="mock-plate mock-plate--3">
            <RefreshCw size={16} strokeWidth={2.2} />
            v2.4.1
          </span>
        </div>
      </div>
    </div>
  )
}

// 24/7 Support — a small chat exchange
function MockSupport() {
  return (
    <div className="feature-mock">
      <div className="mock-chat">
        <span className="mock-bubble mock-bubble--in">Need help?</span>
        <span className="mock-bubble mock-bubble--out">On it — fixed! ✓</span>
        <span className="mock-online">
          <i /> 3 staff online
        </span>
      </div>
    </div>
  )
}

const features = [
  {
    title: 'Undetected',
    desc: 'Built with safety first. Stay under the radar with our secure core.',
    Mock: MockShield,
  },
  {
    title: 'Optimized',
    desc: 'Instant injection and execution. No lag, no waiting, just speed.',
    Mock: MockSpeed,
  },
  {
    title: 'Regular Updates',
    desc: 'Scripts get patched regularly to keep them working after game updates.',
    Mock: MockUpdates,
  },
  {
    title: '24/7 Support',
    desc: 'Our team and community are always online to help you out.',
    Mock: MockSupport,
  },
]

function Features() {
  return (
    <section className="section section--features" id="features">
      <SectionHead
        kicker="Features"
        title={<>Why <span className="accent">OsamaHub</span>?</>}
        sub="Everything you need, nothing you don't."
      />

      <div className="feature-grid">
        {features.map(({ title, desc, Mock }) => (
          <div key={title} className="feature-card">
            <Mock />
            <div className="feature-body">
              <h3 className="feature-title">{title}</h3>
              <p className="feature-desc">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------------- SUPPORTED GAMES ----------------
   To add a game: paste its placeId below (the number from the
   roblox.com game URL). Name + thumbnail are fetched automatically. */

const SUPPORTED_GAMES = [
  109397169461300, // SNIPER DUELS
  94987506187454, // REDLINER
  122446657157717, // Sniper Arena
  72920620366355, // Operation One
  15002061926, // Death Ball
  14259168147, // Basketball Legends
]

function SupportedGames() {
  const [games, setGames] = useState(null) // null = loading, [] = failed/empty

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        // 1) placeId -> universeId
        const universeIds = (
          await Promise.all(
            SUPPORTED_GAMES.map((placeId) =>
              fetch(`/rbx-apis/universes/v1/places/${placeId}/universe`)
                .then((r) => (r.ok ? r.json() : null))
                .then((d) => d?.universeId ?? null)
                .catch(() => null)
            )
          )
        ).filter(Boolean)

        if (!universeIds.length) throw new Error('no universe ids')
        const ids = universeIds.join(',')

        // 2) game details + thumbnails
        const [gamesRes, thumbsRes] = await Promise.all([
          fetch(`/rbx-games/v1/games?universeIds=${ids}`).then((r) => r.json()),
          fetch(
            `/rbx-thumbs/v1/games/multiget/thumbnails?universeIds=${ids}&size=768x432&format=Png&isCircular=false`
          ).then((r) => r.json()),
        ])
        if (cancelled) return

        const thumbs = {}
        for (const t of thumbsRes.data ?? []) {
          thumbs[t.universeId] = t.thumbnails?.[0]?.imageUrl ?? null
        }

        const byUniverse = {}
        for (const g of gamesRes.data ?? []) {
          byUniverse[g.id] = g
        }

        setGames(
          universeIds
            .map((uid) => {
              const g = byUniverse[uid]
              if (!g) return null
              return {
                id: uid,
                name: g.name,
                playing: g.playing,
                url: `https://www.roblox.com${g.canonicalUrlPath ?? ''}`,
                thumb: thumbs[uid],
              }
            })
            .filter(Boolean)
        )
      } catch {
        if (!cancelled) setGames([])
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section className="section" id="games">
      <SectionHead
        kicker="Games"
        title={<>Supported <span className="accent">Games</span></>}
        sub="Scripts ready for all of these — more added all the time."
      />

      <div className="games-grid">
        {games === null &&
          SUPPORTED_GAMES.map((id) => (
            <div key={id} className="card">
              <div className="card-inner game-card">
                <div className="game-thumb game-thumb--loading" />
                <div className="game-info">
                  <span className="game-name game-name--loading">Loading…</span>
                </div>
              </div>
            </div>
          ))}

        {games !== null &&
          games.map((game) => (
            <a
              key={game.id}
              href={game.url}
              target="_blank"
              rel="noreferrer"
              className="card game-link"
            >
              <div className="card-inner game-card">
                <div className="game-thumb">
                  {game.thumb && <img src={game.thumb} alt={game.name} loading="lazy" />}
                  <span className="game-badge">Supported</span>
                </div>
                <div className="game-info">
                  <span className="game-name">{game.name}</span>
                  {typeof game.playing === 'number' && (
                    <span className="game-playing">
                      <Users size={13} strokeWidth={2.5} />
                      {game.playing.toLocaleString()} playing
                    </span>
                  )}
                </div>
              </div>
            </a>
          ))}
      </div>

      {games !== null && games.length === 0 && (
        <p className="games-error">
          Couldn't load games right now — check back in a bit.
        </p>
      )}
    </section>
  )
}

/* ---------------- PRICING ---------------- */

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    tag: 'Starter',
    featured: false,
    features: [
      'Get key with ads',
      'Key lasts 24 hours',
      'Access to all scripts',
      'Community support',
    ],
    cta: 'Get Key',
    href: '/get-key',
  },
  {
    name: 'Lifetime',
    price: '$14.99',
    period: 'one time',
    tag: 'Best Value',
    featured: true,
    features: [
      'No ads — instant key',
      'Pay once, keep forever',
      'Priority script updates',
      'Early access to betas',
      'Exclusive Discord role',
    ],
    cta: 'Buy Lifetime',
    href: 'https://discord.gg/vJ7HbfTaMy',
  },
]

function Pricing() {
  return (
    <section className="section" id="pricing">
      <SectionHead
        kicker="Pricing"
        title={<>Choose your <span className="accent">plan</span></>}
        sub="Start free, upgrade whenever you want."
      />

      <div className="pricing-grid">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`card ${plan.featured ? 'card--featured' : ''}`}
          >
            <div className="card-inner">
              <span className="plan-tag">{plan.tag}</span>
              <h3 className="plan-name">{plan.name}</h3>
              <div className="plan-price">
                {plan.price}
                <span className="plan-period"> {plan.period}</span>
              </div>
              <ul className="plan-features">
                {plan.features.map((f) => (
                  <li key={f}>
                    <span className="check">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href={plan.href}
                target={plan.href.startsWith('http') ? '_blank' : undefined}
                rel={plan.href.startsWith('http') ? 'noreferrer' : undefined}
                className={plan.featured ? 'getkey-btn plan-cta' : 'ghost-btn plan-cta'}
              >
                {plan.cta}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------------- DEVELOPERS ---------------- */

const devs = [
  {
    name: 'Flock',
    role: 'Founder & Developer',
    discord: 'flock9899',
    img: '/flock.png',
  },
  {
    name: 'Azrix',
    role: 'Founder & Developer',
    discord: 'azrix',
    img: '/azrix.png',
  },
  {
    name: 'Neex',
    role: 'Developer',
    discord: 'twojastart',
    img: '/neex.jpg',
  },
]

function Developers() {
  return (
    <section className="section" id="developers">
      <SectionHead
        kicker="Team"
        title={<>The <span className="accent">Developers</span></>}
        sub="The people behind OsamaHub."
      />

      <div className="dev-grid">
        {devs.map((dev) => (
          <div key={dev.name} className="card">
            <div className="card-inner dev-card">
              <div className="dev-avatar-wrap">
                <img src={dev.img} alt={dev.name} className="dev-avatar" />
              </div>
              <div className="dev-discord">
                <DiscordIcon size={15} />
                {dev.discord}
              </div>
              <h3 className="dev-name">{dev.name}</h3>
              <p className="dev-role">{dev.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------------- KEY SYSTEM ----------------
   Each checkpoint is a work.ink shortened link. Checkpoint completion and
   the key pool live server-side (see server.js) — the browser only holds an
   anonymous session id. Tokens are verified server-side, single-use. */

const CHECKPOINT_LINKS = [
  'https://work.ink/21q5/502529c2-1983-410d-b90e-112672093c46',
  'https://work.ink/21q5/502529c2-1983-410d-b90e-112672093c46',
  'https://work.ink/21q5/502529c2-1983-410d-b90e-112672093c46',
]

const getSessionId = () => {
  let id = localStorage.getItem('oh_session')
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem('oh_session', id)
  }
  return id
}

const api = async (path, options) => {
  const res = await fetch(path, options)
  const data = await res.json().catch(() => ({}))
  return { ok: res.ok, status: res.status, data }
}

function CheckpointAlert({ index, onClose }) {
  return (
    <div className="cp-alert-wrap" onClick={onClose}>
      <div className="cp-alert" onClick={(e) => e.stopPropagation()}>
        <svg className="cp-check" viewBox="0 0 52 52" aria-hidden="true">
          <circle className="cp-check-circle" cx="26" cy="26" r="24" fill="none" />
          <path className="cp-check-mark" fill="none" d="M14 27l8 8 16-16" />
        </svg>
        <h3 className="cp-alert-title">Checkpoint {index + 1} completed!</h3>
        <p className="cp-alert-sub">
          {index >= 2
            ? 'All checkpoints done — generate your key below.'
            : 'Nice — keep going to unlock your key.'}
        </p>
      </div>
    </div>
  )
}

function KeySystem() {
  const [completed, setCompleted] = useState(0)
  const [key, setKey] = useState(null)
  const [busy, setBusy] = useState(true)
  const [error, setError] = useState(null)
  const [alertIdx, setAlertIdx] = useState(null)
  const [outOfKeys, setOutOfKeys] = useState(false)
  const ranOnce = useRef(false)

  // on arrival: submit the work.ink token (if we just came back from a
  // checkpoint) and load progress + any already-claimed key from the server
  useEffect(() => {
    if (ranOnce.current) return // StrictMode double-mount guard — token is single-use
    ranOnce.current = true

    const session = getSessionId()
    const params = new URLSearchParams(window.location.search)
    const rawToken = params.get('token')
    // work.ink leaves "{TOKEN}" untouched when substitution isn't configured
    const token = rawToken && !rawToken.includes('{') ? rawToken : null

    async function init() {
      try {
        if (token) {
          window.history.replaceState(null, '', '/get-key')
          const res = await api('/api/checkpoint', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ session, token }),
          })
          if (res.ok) {
            setCompleted(res.data.completed)
            setAlertIdx(res.data.completed - 1) // celebrate the one just finished
          } else {
            console.warn('[key-system] checkpoint rejected:', res.data)
            setError(
              res.status === 403
                ? "Checkpoint couldn't be verified — please try it again."
                : 'Something went wrong — please try again.'
            )
          }
        }
        const res = await api(`/api/progress?session=${encodeURIComponent(session)}`)
        if (res.ok) {
          setCompleted((c) => Math.max(c, res.data.completed))
          if (res.data.key) setKey(res.data.key)
        } else if (!token) {
          setError('The key system is offline right now — check back soon.')
        }
      } catch {
        setError('The key system is offline right now — check back soon.')
      } finally {
        setBusy(false)
      }
    }
    init()
  }, [])

  useEffect(() => {
    if (alertIdx === null) return
    const t = setTimeout(() => setAlertIdx(null), 3500)
    return () => clearTimeout(t)
  }, [alertIdx])

  const startCheckpoint = async (i) => {
    const link = CHECKPOINT_LINKS[i]
    try {
      // Link Override: make work.ink send the user back here with the token,
      // regardless of the link's dashboard destination
      const destination = encodeURIComponent(
        `${window.location.origin}/get-key?token={TOKEN}`
      )
      const res = await fetch(`/workink/_api/v2/override?destination=${destination}`)
      const { sr } = await res.json()
      window.location.href = sr ? `${link}?sr=${encodeURIComponent(sr)}` : link
    } catch {
      window.location.href = link // fall back to the link's normal destination
    }
  }

  const generateKey = async () => {
    setBusy(true)
    setError(null)
    try {
      const res = await api('/api/claim', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ session: getSessionId() }),
      })
      if (res.ok) {
        setKey(res.data.key)
      } else if (res.status === 410) {
        setOutOfKeys(true)
      } else {
        setError(res.data.error ?? 'Something went wrong — please try again.')
      }
    } catch {
      setError('The key system is offline right now — check back soon.')
    } finally {
      setBusy(false)
    }
  }

  const checkpoints = [0, 1, 2].map((i) => i < completed)
  const current = completed < 3 ? completed : -1
  const allDone = completed >= 3

  return (
    <div className="key-system">
      <div className="roadmap">
        {checkpoints.map((completed, i) => {
          const state = completed ? 'done' : i === current ? 'current' : 'locked'
          return (
            <Fragment key={i}>
              {i > 0 && (
                <div
                  className={`roadmap-line ${checkpoints[i - 1] ? 'roadmap-line--done' : ''}`}
                />
              )}
              <div className={`roadmap-step roadmap-step--${state}`}>
                <div className="roadmap-node">
                  {completed ? (
                    <CheckCircle2 size={26} />
                  ) : state === 'current' ? (
                    <KeyRound size={23} />
                  ) : (
                    <Lock size={21} />
                  )}
                </div>
                <span className="roadmap-label">Checkpoint {i + 1}</span>
                <span className="roadmap-status">
                  {completed ? 'Completed' : state === 'current' ? 'Up next' : 'Locked'}
                </span>
                {state === 'current' && (
                  <button
                    type="button"
                    className="getkey-btn roadmap-start"
                    onClick={() => startCheckpoint(i)}
                    disabled={busy}
                  >
                    Start
                    <ExternalLink size={15} />
                  </button>
                )}
              </div>
            </Fragment>
          )
        })}
      </div>

      {allDone && !key && !outOfKeys && (
        <button
          type="button"
          className="getkey-btn key-generate"
          onClick={generateKey}
          disabled={busy}
        >
          <KeyRound size={18} />
          {busy ? 'Please wait…' : 'Generate Key'}
        </button>
      )}

      {outOfKeys && (
        <p className="games-error">All keys are claimed right now — check back soon.</p>
      )}

      {error && <p className="games-error">{error}</p>}

      {key && (
        <div className="key-result">
          <span className="key-label">Your key — valid for 24 hours</span>
          <LoaderBox lpKey={key} />
        </div>
      )}

      {alertIdx !== null && (
        <CheckpointAlert index={alertIdx} onClose={() => setAlertIdx(null)} />
      )}
    </div>
  )
}

function KeyPage() {
  return (
    <>
      <header className="key-top">
        <a href="/" className="nav-logo">
          <Logo size={52} />
        </a>
        <a href="/" className="ghost-btn key-back">
          <ArrowLeft size={16} />
          Back to site
        </a>
      </header>
      <main className="key-main">
        <h1 className="key-title">
          Get your <span className="accent">Key</span>
        </h1>
        <p className="section-sub">
          Complete all 3 checkpoints to unlock your free 24-hour key.
        </p>
        <KeySystem />
      </main>
    </>
  )
}

/* ---------------- FOOTER ---------------- */

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Logo size={46} />
          <span className="nav-logo-text">
            Osama<span className="accent">Hub</span>
          </span>
        </div>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#games">Games</a>
          <a href="#pricing">Pricing</a>
          <a href="#developers">Developers</a>
          <a href="#dashboard">Dashboard</a>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} OsamaHub. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

/* ---------------- APP ---------------- */

export default function App() {
  const isKeyPage = window.location.pathname.replace(/\/+$/, '') === '/get-key'

  return (
    <div className="page">
      <div className="bg-pattern" />
      <Particles />
      <CursorGlow />
      {isKeyPage ? (
        <KeyPage />
      ) : (
        <>
          <Navbar />
          <main>
            <Hero />
            <Features />
            <SupportedGames />
            <Pricing />
            <Developers />
          </main>
          <Footer />
        </>
      )}
    </div>
  )
}
