import { Link } from 'react-router-dom'
import WhatsAppIcon from '../components/WhatsAppIcon'

const PILLARS = [
  {
    icon: '🥗',
    title: 'Whole-Food Nutrition',
    body: 'Personalised meal guidance built around real food — no supplements, no crash diets, no calorie-counting obsession.',
  },
  {
    icon: '⚡',
    title: 'Metabolic Activation',
    body: 'Targeted strategies to wake up a sluggish metabolism and keep your energy consistent through the day.',
  },
  {
    icon: '🧘',
    title: 'Stress & Sleep',
    body: 'Cortisol management and sleep hygiene — two factors most programs ignore that make or break your results.',
  },
  {
    icon: '📈',
    title: 'Habit & Accountability',
    body: 'Weekly check-ins and a supportive community to keep you consistent long after the program ends.',
  },
]

const PROGRAMS = [
  {
    badge: 'Foundation',
    title: ['Metabolic Reset', 'Foundation'],
    desc: 'The perfect starting point. Learn the fundamentals, clean up your baseline, and build momentum.',
    features: ['4-week guided program', 'Meal framework & food lists', 'Group WhatsApp support', 'Weekly live Q&A'],
    param: 'foundation',
    featured: false,
  },
  {
    badge: 'Most Popular',
    title: ['Metabolic Reset', 'Transformation'],
    desc: 'A deeper, more comprehensive reset with personalised protocols and closer guidance.',
    features: ['8-week structured program', 'Custom meal plan', 'Priority WhatsApp access', 'Bi-weekly 1:1 check-ins', 'Metabolic health analysis'],
    param: 'transformation',
    featured: true,
  },
  {
    badge: 'Premium',
    title: ['Metabolic Reset', 'Premium 1:1'],
    desc: 'Fully personalised, high-touch coaching for those who want the fastest, most supported path.',
    features: ['12-week 1:1 program', 'Daily WhatsApp access', 'Full lab & lifestyle review', 'Custom protocols updated weekly', 'Post-program maintenance plan'],
    param: 'premium',
    featured: false,
  },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="mono">Conlen Metabolic Reset</div>
        <h1>Reset. Restore.<br /><em>Reclaim your health.</em></h1>
        <p>A science-backed, whole-food approach to resetting your metabolism — guided by experts, built for real life.</p>
        <Link className="hero-btn" to="/register">
          <WhatsAppIcon />
          Register on WhatsApp
        </Link>
      </section>

      <div className="intro">
        <div className="mono" style={{ color: 'var(--green)' }}>What is this program?</div>
        <h2>More than a diet — a complete metabolic reset</h2>
        <p>Conlen Metabolic Reset is a structured program that helps you understand how your body works, build habits that last, and feel genuinely well — without deprivation or guesswork.</p>
      </div>

      <section className="pillars">
        <div className="pillars-inner">
          <div className="mono">The Four Pillars</div>
          <h2>How we approach your health</h2>
          <div className="pillars-grid">
            {PILLARS.map(p => (
              <div className="pillar" key={p.title}>
                <div className="pillar-icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="programs">
        <div className="programs-inner">
          <div className="mono">Choose your path</div>
          <h2>Three program tiers</h2>
          <div className="programs-grid">
            {PROGRAMS.map(p => (
              <div className={`prog-card${p.featured ? ' featured' : ''}`} key={p.param}>
                <div className="prog-badge">{p.badge}</div>
                <h3>{p.title[0]}<br />{p.title[1]}</h3>
                <p>{p.desc}</p>
                <ul>
                  {p.features.map(f => <li key={f}>{f}</li>)}
                </ul>
                <Link className="prog-link" to={`/register?program=${p.param}`}>Register →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="mono">Ready to begin?</div>
        <h2>Your reset starts<br />with one message</h2>
        <p>Fill in the registration form and we'll connect with you on WhatsApp to confirm your spot and answer any questions.</p>
        <Link className="hero-btn" to="/register">
          <WhatsAppIcon />
          Register Now
        </Link>
      </section>

      <footer>
        <strong>Conlen Metabolic Reset</strong> &nbsp;·&nbsp; Calicut, Kerala
      </footer>
    </>
  )
}
