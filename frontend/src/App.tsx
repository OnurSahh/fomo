import { useEffect, useRef } from 'react'

type NavLink = {
  label: string
  href: string
}

type Metric = {
  label: string
  value: string
}

type Feature = {
  id: string
  title: string
  description: string
  cta: string
}

const navLinks: NavLink[] = [
  { label: 'Overview', href: '#overview' },
  { label: 'Staking', href: '#staking' },
  { label: 'Swap', href: '#swap' },
  { label: 'Governance', href: '#governance' }
]

const metrics: Metric[] = [
  { label: 'APY', value: '38%' },
  { label: 'Holders', value: '125K' },
  { label: 'Volume', value: '$24.8M' }
]

const features: Feature[] = [
  {
    id: 'staking',
    title: 'Effortless yield',
    description: 'Stake once, watch rewards stay on schedule.',
    cta: 'Staking'
  },
  {
    id: 'swap',
    title: 'Instant swap',
    description: 'Smart routing keeps price impact in check.',
    cta: 'Swap'
  },
  {
    id: 'governance',
    title: 'Clear votes',
    description: 'Decisions trackable, delegation three taps away.',
    cta: 'Governance'
  }
]

const App = () => {
  return (
    <div className="page">
      <BackgroundField />
      <div className="page__content">
        <nav className="navbar">
          <div className="navbar__brand">
            <span className="brand__glyph" />
            <span className="brand__wordmark">FOMO TOKEN</span>
          </div>
          <div className="navbar__links">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} className="navbar__link">
                {link.label}
              </a>
            ))}
          </div>
          <button className="navbar__cta" type="button">
            Join waitlist
          </button>
        </nav>

        <main>
          <Hero />
          <Metrics />
          <Features />
          <WhyFomo />
          <CallToAction />
        </main>

        <footer className="footer">
          <span>© {new Date().getFullYear()} FOMO TOKEN. All rights reserved.</span>
          <div className="footer__links">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#contact">Contact</a>
          </div>
        </footer>
      </div>
    </div>
  )
}

const Hero = () => (
  <section className="section section--hero" id="overview">
    <div className="hero__lead">
      <h1>
        <span>FOMO</span>
        <span>Swap and stake</span>
        <span>seamlessly</span>
      </h1>
      <p>Instant execution, premium control, zero clutter.</p>
      <div className="hero__actions">
        <button className="primary-button" type="button">
          Get access
        </button>
        <button className="secondary-button" type="button">
          View trailer
        </button>
      </div>
    </div>
    <aside className="hero__summary">
      <div className="summary__line">
        <span className="summary__label">Status</span>
        <span className="summary__value">Live</span>
      </div>
      <div className="summary__line">
        <span className="summary__label">Mainnet</span>
        <span className="summary__value">32 days</span>
      </div>
      <div className="summary__line">
        <span className="summary__label">Assurance</span>
        <span className="summary__value">Audit underway</span>
      </div>
    </aside>
  </section>
)

const Metrics = () => (
  <section className="section section--metrics">
    {metrics.map(metric => (
      <div key={metric.label} className="metric">
        <span className="metric__value">{metric.value}</span>
        <span className="metric__label">{metric.label}</span>
      </div>
    ))}
  </section>
)

const Features = () => (
  <section className="section section--features">
    {features.map(feature => (
      <article key={feature.id} id={feature.id} className="feature">
        <header>
          <h3>{feature.title}</h3>
        </header>
        <p>{feature.description}</p>
        <a href="#contact" className="feature__cta">
          {feature.cta}
        </a>
      </article>
    ))}
  </section>
)

const WhyFomo = () => (
  <section className="section section--why">
    <h2>Why FOMO wins.</h2>
    <div className="why__grid">
      <article>
        <h3>Predictable</h3>
        <p>Adaptive vaults steady yield even when markets swing.</p>
      </article>
      <article>
        <h3>Transparent</h3>
        <p>Live analytics keep liquidity, rewards, and votes in plain view.</p>
      </article>
      <article>
        <h3>Trusted</h3>
        <p>Every move is logged instantly for community-grade confidence.</p>
      </article>
    </div>
  </section>
)

const CallToAction = () => (
  <section className="section section--cta" id="contact">
    <div className="cta__text">
      <h2>Be first in line.</h2>
      <p>Join the waitlist and experience FOMO Token before the public launch.</p>
    </div>
    <form className="cta__form" aria-label="waitlist form">
      <label className="visually-hidden" htmlFor="cta-email">
        Email
      </label>
      <input id="cta-email" type="email" placeholder="Your email" required />
      <button type="submit">Join the waitlist</button>
    </form>
  </section>
)

const BackgroundField = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const stars: Array<{
      x: number
      y: number
      radius: number
      opacity: number
      vx: number
      vy: number
      homeX: number
      homeY: number
    }> = []
    const trail: Array<{ x: number; y: number; opacity: number; radius: number }> = []
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    let frame: number

    const setSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      stars.length = 0
      const count = Math.min(1000, Math.floor((canvas.width + canvas.height) / 0.5))
      for (let i = 0; i < count; i += 1) {
        const star = {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5 + 0.4,
          opacity: Math.random() * 0.4 + 0.45,
          vx: 0,
          vy: 0,
          homeX: 0,
          homeY: 0
        }
        star.homeX = star.x
        star.homeY = star.y
        stars.push(star)
      }
    }

    const handlePointerMove = (event: MouseEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      trail.push({
        x: event.clientX,
        y: event.clientY,
        opacity: 0.8,
        radius: 1.6
      })
      if (trail.length > 8) {
        trail.shift()
      }
    }

    const render = () => {
      context.clearRect(0, 0, canvas.width, canvas.height)

      trail.forEach(point => {
        point.opacity *= 0.85
        point.radius *= 0.85
        if (point.opacity <= 0.08) return
        context.beginPath()
        context.arc(point.x, point.y, point.radius, 0, Math.PI * 2)
        context.fillStyle = `rgba(255, 255, 255, ${point.opacity})`
        context.fill()
      })

      for (let i = trail.length - 1; i >= 0; i -= 1) {
        if (trail[i].opacity <= 0.02) {
          trail.splice(i, 1)
        }
      }

      stars.forEach(star => {
        const dx = pointer.x - star.x
        const dy = pointer.y - star.y
        const distance = Math.hypot(dx, dy)
        const influence = 20

        if (distance < influence) {
          const force = (influence - distance) / influence
          const angle = Math.atan2(dy, dx)
          star.vx -= Math.cos(angle) * force * 0.4
          star.vy -= Math.sin(angle) * force * 0.4
        } else {
          star.vx += (star.homeX - star.x) * 0.001
          star.vy += (star.homeY - star.y) * 0.001
        }

        star.vx *= 0.97
        star.vy *= 0.97
        star.x += star.vx
        star.y += star.vy

        context.beginPath()
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        context.fillStyle = `rgba(255, 255, 255, ${star.opacity})`
        context.fill()
      })

      frame = requestAnimationFrame(render)
    }

    setSize()
    render()
    window.addEventListener('resize', setSize)
    window.addEventListener('mousemove', handlePointerMove)

    return () => {
      window.removeEventListener('resize', setSize)
      window.removeEventListener('mousemove', handlePointerMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={canvasRef} className="background-canvas" aria-hidden="true" />
}

export default App

