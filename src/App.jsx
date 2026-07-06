import { Fragment, useEffect, useState } from 'react'
import {
  ShieldCheck,
  Zap,
  RefreshCw,
  Headphones,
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
   Chrome "OH" monogram drawn in SVG — the H sits inside the O,
   its first leg tucked into the O's opening. */

function Logo({ size = 44 }) {
  return (
    <svg
      viewBox="0 0 150 110"
      width={size}
      height={Math.round(size * 0.73)}
      className="logo-oh"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="chromeBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.22" stopColor="#e9eaee" />
          <stop offset="0.42" stopColor="#8d909a" />
          <stop offset="0.5" stopColor="#3f424a" />
          <stop offset="0.56" stopColor="#f8f9fb" />
          <stop offset="0.78" stopColor="#8f929c" />
          <stop offset="1" stopColor="#e6e9ed" />
        </linearGradient>
        <linearGradient id="chromeSheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="0.35" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.6" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.8" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* O — the H's first leg sits inside its opening */}
      <text
        x="2"
        y="92"
        fontFamily="'Times New Roman', Georgia, serif"
        fontWeight="bold"
        fontSize="106"
        fill="url(#chromeBody)"
        stroke="#1c1d22"
        strokeWidth="1.5"
        paintOrder="stroke"
      >
        O
      </text>
      {/* H — overlapping so the left leg is inside the O */}
      <text
        x="61"
        y="88"
        fontFamily="'Times New Roman', Georgia, serif"
        fontWeight="bold"
        fontSize="88"
        fill="url(#chromeBody)"
        stroke="#1c1d22"
        strokeWidth="1.5"
        paintOrder="stroke"
      >
        H
      </text>
      {/* specular sheen pass */}
      <text
        x="2"
        y="92"
        fontFamily="'Times New Roman', Georgia, serif"
        fontWeight="bold"
        fontSize="106"
        fill="url(#chromeSheen)"
        opacity="0.5"
      >
        O
      </text>
      <text
        x="61"
        y="88"
        fontFamily="'Times New Roman', Georgia, serif"
        fontWeight="bold"
        fontSize="88"
        fill="url(#chromeSheen)"
        opacity="0.5"
      >
        H
      </text>
    </svg>
  )
}

/* ---------------- NAVBAR ---------------- */

function Navbar() {
  const [atTop, setAtTop] = useState(true)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const expanded = atTop || hovered

  return (
    <header className="nav-wrap">
      <nav
        className={`nav ${expanded ? 'nav--expanded' : 'nav--squeezed'}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <a href="#home" className="nav-logo">
          <Logo size={56} />
        </a>

        <div className="nav-links">
          <a href="#home" className="nav-link">Home</a>
          <a href="#features" className="nav-link">Features</a>
          <a href="#games" className="nav-link">Games</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#developers" className="nav-link">Developers</a>
        </div>

        <a href="#dashboard" className="dash-btn">
          <span className="dash-btn-text">Dashboard</span>
          <span className="dash-btn-arrow">→</span>
          <span className="dash-btn-shine" />
        </a>
      </nav>
    </header>
  )
}

/* ---------------- PARTICLES ---------------- */

const particles = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 53 + 7) % 100}%`,
  size: 3 + ((i * 7) % 5),
  duration: 9 + ((i * 3) % 8),
  delay: -((i * 1.7) % 12),
  opacity: 0.35 + ((i * 13) % 40) / 100,
}))

function Particles() {
  return (
    <div className="particles">
      {particles.map((p, i) => (
        <span
          key={i}
          className="particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--p-opacity': p.opacity,
          }}
        />
      ))}
    </div>
  )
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

/* ---------------- HERO ---------------- */

const LOADER_SCRIPT =
  'loadstring(game:HttpGet("https://raw.githubusercontent.com/osamahub/loader/main/OsamaHub.lua"))()'

function LoaderBox() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LOADER_SCRIPT)
    } catch {
      // clipboard API unavailable — fall back to a hidden textarea
      const ta = document.createElement('textarea')
      ta.value = LOADER_SCRIPT
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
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
          <span className="tok-fn">loadstring</span>
          <span className="tok-p">(</span>
          <span className="tok-obj">game</span>
          <span className="tok-p">:</span>
          <span className="tok-fn">HttpGet</span>
          <span className="tok-p">(</span>
          <span className="tok-str">"https://raw.githubusercontent.com/osamahub/loader/main/OsamaHub.lua"</span>
          <span className="tok-p">)</span>
          <span className="tok-p">)</span>
          <span className="tok-p">()</span>
        </code>
      </pre>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-badge">✦ #1 Script Hub</div>
      <h1 className="hero-title">
        <span className="metallic">Osama</span>
        <span className="hero-title-pink">Hub</span>
      </h1>
      <p className="hero-sub">
        The most powerful hub out there. Fast, undetected and always updated —
        grab your key and start dominating.
      </p>
      <div className="hero-actions">
        <a href="/get-key" className="getkey-btn">
          Get Key
          <span className="dash-btn-shine" />
        </a>
        <a
          href="https://discord.gg/osamahub"
          target="_blank"
          rel="noreferrer"
          className="ghost-btn discord-btn"
        >
          <DiscordIcon />
          Join Discord
        </a>
      </div>
      <LoaderBox />
      <div className="hero-glow" />
    </section>
  )
}

/* ---------------- FEATURES ---------------- */

const features = [
  {
    icon: ShieldCheck,
    title: 'Undetected',
    desc: 'Built with safety first. Stay under the radar with our secure core.',
  },
  {
    icon: Zap,
    title: 'Blazing Fast',
    desc: 'Instant injection and execution. No lag, no waiting, just speed.',
  },
  {
    icon: RefreshCw,
    title: 'Auto Updates',
    desc: 'Scripts update automatically the moment a patch drops.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    desc: 'Our team and community are always online to help you out.',
  },
]

function FlowArrow() {
  return (
    <div className="flow-arrow" aria-hidden="true">
      <span>❯</span>
      <span>❯</span>
      <span>❯</span>
    </div>
  )
}

function Features() {
  return (
    <section className="section section--features" id="features">
      <h2 className="section-title">
        <span className="metallic">Why</span> <span className="pink">OsamaHub</span>
        <span className="metallic">?</span>
      </h2>
      <p className="section-sub">Everything you need, nothing you don't.</p>

      <div className="features-flow">
        {features.map((feat, i) => {
          const Icon = feat.icon
          return (
            <div key={feat.title} className="feature-step">
              <div className="card spin-border feature-card">
                <div className="card-inner">
                  <div className="feature-icon">
                    <Icon size={28} strokeWidth={2} />
                  </div>
                  <h3 className="feature-title">{feat.title}</h3>
                  <p className="feature-desc">{feat.desc}</p>
                </div>
              </div>
              {i < features.length - 1 && <FlowArrow />}
            </div>
          )
        })}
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
      <h2 className="section-title">
        <span className="metallic">Supported</span> <span className="pink">Games</span>
      </h2>
      <p className="section-sub">Scripts ready for all of these — more added all the time.</p>

      <div className="games-grid">
        {games === null &&
          SUPPORTED_GAMES.map((id) => (
            <div key={id} className="card spin-border">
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
              className="card spin-border game-link"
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
    href: '#dashboard',
  },
]

function Pricing() {
  return (
    <section className="section" id="pricing">
      <h2 className="section-title">
        <span className="metallic">Choose your</span> <span className="pink">plan</span>
      </h2>
      <p className="section-sub">Start free, upgrade whenever you want.</p>

      <div className="pricing-grid">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`card spin-border ${plan.featured ? 'card--featured' : ''}`}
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
                className={plan.featured ? 'getkey-btn plan-cta' : 'ghost-btn plan-cta'}
              >
                {plan.cta}
                {plan.featured && <span className="dash-btn-shine" />}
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
      <h2 className="section-title">
        <span className="metallic">The</span> <span className="pink">Developers</span>
      </h2>
      <p className="section-sub">The people behind OsamaHub.</p>

      <div className="dev-grid">
        {devs.map((dev) => (
          <div key={dev.name} className="card spin-border">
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
   Each checkpoint is a work.ink shortened link. Create them at
   https://dashboard.work.ink/ with the destination URL set to:
   http://localhost:5173/get-key?token={TOKEN}
   and paste the short links below. Until then, placeholder links
   simulate completion locally so the flow can be tested. */

const CHECKPOINT_LINKS = [
  'https://work.ink/21q5/502529c2-1983-410d-b90e-112672093c46',
  'https://work.ink/21q5/502529c2-1983-410d-b90e-112672093c46',
  'https://work.ink/21q5/502529c2-1983-410d-b90e-112672093c46',
]

// local stand-in for the key database — a claimed key is removed from the pool
const KEY_POOL_SEED = [
  'OSAMA-7F3K-92LM-XQ4D',
  'OSAMA-2N8V-D5RT-KW9A',
  'OSAMA-M4XZ-81QP-JC6E',
  'OSAMA-9GH2-VB7N-TR5S',
  'OSAMA-K3WD-6YUF-PM8B',
]

const loadJSON = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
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
  const [checkpoints, setCheckpoints] = useState(() =>
    loadJSON('oh_checkpoints', [false, false, false])
  )
  const [key, setKey] = useState(() => localStorage.getItem('oh_key'))
  const [alertIdx, setAlertIdx] = useState(null)
  const [outOfKeys, setOutOfKeys] = useState(false)
  const [copied, setCopied] = useState(false)

  // detect a completed checkpoint when work.ink sends the user back here
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const rawToken = params.get('token')
    const simulated = params.get('simulate') === '1'
    const fromWorkink = document.referrer.includes('work.ink')
    // Which checkpoint did the user just finish? Two candidates: the one they
    // clicked Start on (localStorage) and the cp param from Link Override.
    // work.ink can replay a stale override destination (old cp) on quick
    // re-passes, so prefer whichever candidate still needs completing.
    const cpParam = parseInt(params.get('cp') ?? '-1', 10)
    const stored = parseInt(localStorage.getItem('oh_pending') ?? '-1', 10)
    const candidates = [stored, cpParam].filter((n) => n >= 0 && n <= 2)
    const pending = candidates.find((n) => !checkpoints[n]) ?? candidates[0] ?? -1
    if (pending < 0 || pending > 2) return
    // only treat this visit as a return trip if there is any evidence of one
    if (!rawToken && !simulated && !fromWorkink) return

    // work.ink leaves "{TOKEN}" untouched when the short link was not created
    // as a key-system link — treat that as "no token, referrer-only detection"
    const token =
      rawToken && rawToken !== '{TOKEN}' && !rawToken.includes('{') ? rawToken : null

    const complete = () => {
      localStorage.removeItem('oh_pending')
      window.history.replaceState(null, '', '/get-key')
      setCheckpoints((prev) => {
        if (prev[pending]) return prev
        const next = [...prev]
        next[pending] = true
        localStorage.setItem('oh_checkpoints', JSON.stringify(next))
        setAlertIdx(pending) // first-time completion → celebrate
        return next
      })
    }

    if (token) {
      // single-use verification against work.ink
      fetch(`/workink/_api/v2/token/isValid/${token}?deleteToken=1`)
        .then((r) => r.json())
        .then((d) => {
          if (d.valid || d.deleted) {
            complete()
          } else {
            console.warn('[key-system] work.ink rejected the token:', d)
            // LOCAL MODE: the round trip clearly happened, so accept it anyway.
            // Remove this fallback in production.
            if (fromWorkink || simulated) complete()
          }
        })
        .catch((err) => {
          console.warn('[key-system] verification unreachable, accepting locally:', err)
          complete() // LOCAL ONLY — remove for production
        })
    } else {
      if (rawToken) {
        console.warn(
          '[key-system] work.ink did not replace {TOKEN} — create the short link under ' +
            'the key system (dashboard.work.ink → Developer → Key System) so real tokens are issued.'
        )
      }
      complete()
    }
  }, [])

  useEffect(() => {
    if (alertIdx === null) return
    const t = setTimeout(() => setAlertIdx(null), 3500)
    return () => clearTimeout(t)
  }, [alertIdx])

  const startCheckpoint = async (i) => {
    localStorage.setItem('oh_pending', String(i))
    const link = CHECKPOINT_LINKS[i]
    // no real work.ink link configured yet → simulate the round trip locally
    if (link.startsWith('REPLACE')) {
      window.location.href = '/get-key?simulate=1'
      return
    }
    try {
      // Link Override: make work.ink send the user back here with the token
      // and the checkpoint number, regardless of the link's dashboard destination
      const destination = encodeURIComponent(
        `${window.location.origin}/get-key?token={TOKEN}&cp=${i}`
      )
      const res = await fetch(`/workink/_api/v2/override?destination=${destination}`)
      const { sr } = await res.json()
      window.location.href = sr ? `${link}?sr=${encodeURIComponent(sr)}` : link
    } catch {
      window.location.href = link // fall back to the link's normal destination
    }
  }

  const generateKey = () => {
    const pool = loadJSON('oh_keypool', null) ?? [...KEY_POOL_SEED]
    if (!pool.length) {
      setOutOfKeys(true)
      return
    }
    const claimed = pool[0]
    localStorage.setItem('oh_keypool', JSON.stringify(pool.slice(1))) // removed from the "db"
    localStorage.setItem('oh_key', claimed)
    setKey(claimed)
  }

  const copyKey = async () => {
    await navigator.clipboard.writeText(key)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const resetAll = () => {
    ;['oh_checkpoints', 'oh_pending', 'oh_key'].forEach((k) => localStorage.removeItem(k))
    setCheckpoints([false, false, false])
    setKey(null)
    setOutOfKeys(false)
  }

  const current = checkpoints.findIndex((c) => !c)
  const allDone = current === -1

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
        <button type="button" className="getkey-btn key-generate" onClick={generateKey}>
          <KeyRound size={18} />
          Generate Key
          <span className="dash-btn-shine" />
        </button>
      )}

      {outOfKeys && (
        <p className="games-error">All keys are claimed right now — check back soon.</p>
      )}

      {key && (
        <div className="key-result">
          <span className="key-label">Your key — valid for 24 hours</span>
          <div className="key-row">
            <span className="key-value">{key}</span>
            <button type="button" className="copy-btn" onClick={copyKey}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      )}

      <button type="button" className="key-reset" onClick={resetAll}>
        Reset progress
      </button>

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
          <span className="metallic">Get your</span> <span className="pink">Key</span>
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
            Osama<span className="pink">Hub</span>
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
