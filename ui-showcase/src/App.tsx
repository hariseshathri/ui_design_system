import { type CSSProperties, useMemo, useState } from 'react'
import clsx from 'clsx'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  Command,
  Copy,
  Download,
  Eye,
  Component,
  Filter,
  Gauge,
  Grid3X3,
  Layers3,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  Moon,
  MousePointer2,
  Palette,
  PanelLeft,
  Search,
  Sparkles,
  SunMedium,
  SwatchBook,
  WandSparkles,
  X,
  Zap,
} from 'lucide-react'
import './App.css'

type Theme = 'light' | 'dark'
type Density = 'Comfort' | 'Compact'
type View = 'Dashboard' | 'Design System' | 'Workflow'

const metrics = [
  { label: 'Interface polish', value: '96%', delta: '+18%', icon: Sparkles },
  { label: 'Prototype speed', value: '3.4x', delta: '+42%', icon: Zap },
  { label: 'Accessibility checks', value: 'AA', delta: 'pass', icon: Eye },
  { label: 'Reusable patterns', value: '28', delta: '+9', icon: Layers3 },
]

const chartData = [
  { month: 'Jan', clarity: 42, polish: 34, systems: 22 },
  { month: 'Feb', clarity: 48, polish: 41, systems: 29 },
  { month: 'Mar', clarity: 59, polish: 47, systems: 38 },
  { month: 'Apr', clarity: 64, polish: 56, systems: 45 },
  { month: 'May', clarity: 78, polish: 66, systems: 54 },
  { month: 'Jun', clarity: 86, polish: 74, systems: 68 },
]

const componentRows = [
  { name: 'Command menu', state: 'Keyboard ready', score: 98 },
  { name: 'Filter drawer', state: 'Responsive', score: 94 },
  { name: 'Data card', state: 'Live states', score: 96 },
  { name: 'Timeline item', state: 'Motion tuned', score: 91 },
]

const kanban = [
  {
    status: 'Discover',
    items: ['Map hiring manager needs', 'Audit visual hierarchy', 'Collect resume proof points'],
  },
  {
    status: 'Design',
    items: ['Build token system', 'Prototype dashboard', 'Shape empty and loading states'],
  },
  {
    status: 'Ship',
    items: ['Responsive QA', 'Accessibility pass', 'Portfolio-ready README'],
  },
]

const palette = ['#0f766e', '#e85d75', '#f59e0b', '#3b82f6', '#7c3aed']

function App() {
  const [theme, setTheme] = useState<Theme>('light')
  const [density, setDensity] = useState<Density>('Comfort')
  const [activeView, setActiveView] = useState<View>('Dashboard')
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [accentIndex, setAccentIndex] = useState(0)

  const accent = palette[accentIndex]

  const activeCopy = useMemo(() => {
    if (activeView === 'Design System') {
      return 'Token-driven components with consistent states, sizing, contrast, and reusable decision patterns.'
    }

    if (activeView === 'Workflow') {
      return 'A practical product workflow with task cards, progress states, and recruiter-friendly proof points.'
    }

    return 'A compact product dashboard that demonstrates hierarchy, analytics, interaction design, and detail polish.'
  }, [activeView])

  function copyPitch() {
    const pitch =
      'UI Skills Studio: a React + TypeScript interactive product UI showcasing dashboard design, design systems, responsive layouts, stateful components, and accessibility-aware details.'
    navigator.clipboard?.writeText(pitch)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <main
      className={clsx('app-shell', theme, density === 'Compact' && 'compact')}
      style={{ '--accent': accent } as CSSProperties}
    >
      <aside className={clsx('sidebar', menuOpen && 'open')} aria-label="Showcase sections">
        <div className="brand-lockup">
          <div className="brand-mark">
            <SwatchBook size={20} />
          </div>
          <div>
            <span className="eyebrow">Resume UI showcase</span>
            <strong>UI Skills Studio</strong>
          </div>
        </div>

        <nav className="nav-stack">
          {(['Dashboard', 'Design System', 'Workflow'] as View[]).map((item) => {
            const Icon =
              item === 'Dashboard' ? LayoutDashboard : item === 'Design System' ? Palette : Grid3X3
            return (
              <button
                className={clsx('nav-item', activeView === item && 'active')}
                key={item}
                type="button"
                onClick={() => {
                  setActiveView(item)
                  setMenuOpen(false)
                }}
              >
                <Icon size={18} />
                <span>{item}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-card">
          <div className="score-ring" aria-label="Portfolio readiness 92 percent">
            <span>92</span>
          </div>
          <div>
            <strong>Portfolio readiness</strong>
            <p>Interaction, layout, contrast, and responsive details are represented.</p>
          </div>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <button
            className="icon-button mobile-only"
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={19} />
          </button>

          <div className="search-box">
            <Search size={18} />
            <span>Search components, flows, metrics</span>
            <kbd>
              <Command size={12} /> K
            </kbd>
          </div>

          <div className="topbar-actions">
            <button
              className="segmented"
              type="button"
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              {theme === 'light' ? <SunMedium size={17} /> : <Moon size={17} />}
              <span>{theme === 'light' ? 'Light' : 'Dark'}</span>
            </button>
            <button className="icon-button" type="button" aria-label="Notifications">
              <Bell size={18} />
            </button>
          </div>
        </header>

        <div className="mobile-scrim" hidden={!menuOpen} onClick={() => setMenuOpen(false)} />

        <section className="intro-band">
          <div className="intro-copy">
            <span className="eyebrow">Built for hiring reviewers</span>
            <h1>Interactive UI proof for a stronger job hunt.</h1>
            <p>{activeCopy}</p>
            <div className="intro-actions">
              <button className="primary-action" type="button" onClick={copyPitch}>
                {copied ? <Check size={18} /> : <Copy size={18} />}
                <span>{copied ? 'Pitch copied' : 'Copy resume pitch'}</span>
              </button>
              <button className="secondary-action" type="button">
                <Download size={18} />
                <span>Export case notes</span>
              </button>
            </div>
          </div>

          <div className="preview-panel" aria-label="Interactive UI preview">
            <div className="browser-dots">
              <i />
              <i />
              <i />
            </div>
            <div className="preview-toolbar">
              <div>
                <span>Candidate UI Kit</span>
                <strong>Launch Review</strong>
              </div>
              <button type="button">
                <Filter size={15} />
                Filter
              </button>
            </div>
            <div className="preview-grid">
              <div className="visual-card tall">
                <div className="mini-chart">
                  <span style={{ height: '45%' }} />
                  <span style={{ height: '62%' }} />
                  <span style={{ height: '76%' }} />
                  <span style={{ height: '54%' }} />
                  <span style={{ height: '88%' }} />
                </div>
              </div>
              <div className="visual-card">
                <MousePointer2 size={22} />
                <span>Hover states</span>
              </div>
              <div className="visual-card">
                <WandSparkles size={22} />
                <span>Motion polish</span>
              </div>
            </div>
          </div>
        </section>

        <section className="control-strip" aria-label="Showcase controls">
          <div className="control-group">
            <span>Density</span>
            <button
              className={clsx(density === 'Comfort' && 'selected')}
              type="button"
              onClick={() => setDensity('Comfort')}
            >
              Comfort
            </button>
            <button
              className={clsx(density === 'Compact' && 'selected')}
              type="button"
              onClick={() => setDensity('Compact')}
            >
              Compact
            </button>
          </div>
          <div className="swatches" aria-label="Accent colors">
            {palette.map((color, index) => (
              <button
                aria-label={`Use accent color ${index + 1}`}
                className={clsx(accentIndex === index && 'active')}
                key={color}
                onClick={() => setAccentIndex(index)}
                style={{ backgroundColor: color }}
                type="button"
              />
            ))}
          </div>
        </section>

        {activeView === 'Dashboard' && <Dashboard />}
        {activeView === 'Design System' && <DesignSystem />}
        {activeView === 'Workflow' && <Workflow />}
      </section>
    </main>
  )
}

function Dashboard() {
  return (
    <section className="content-grid">
      <div className="metrics-grid">
        {metrics.map(({ label, value, delta, icon: Icon }) => (
          <article className="metric-card" key={label}>
            <div className="metric-icon">
              <Icon size={19} />
            </div>
            <span>{label}</span>
            <strong>{value}</strong>
            <small>{delta}</small>
          </article>
        ))}
      </div>

      <article className="panel wide">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">Product thinking</span>
            <h2>UI quality trend</h2>
          </div>
          <button className="ghost-button" type="button">
            <ChevronDown size={17} />
            Last 6 months
          </button>
        </div>
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="clarity" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--grid)" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} width={32} />
              <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid var(--border)' }} />
              <Area
                dataKey="clarity"
                fill="url(#clarity)"
                stroke="var(--accent)"
                strokeWidth={3}
                type="monotone"
              />
              <Area dataKey="polish" fill="transparent" stroke="#e85d75" strokeWidth={2} type="monotone" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="panel">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">Recruiter scan</span>
            <h2>Skill evidence</h2>
          </div>
          <Gauge size={20} />
        </div>
        <div className="evidence-list">
          {['Responsive layouts', 'Design tokens', 'Data visualization', 'Accessible states'].map(
            (item, index) => (
              <div className="evidence-item" key={item}>
                <span>{index + 1}</span>
                <strong>{item}</strong>
                <Check size={17} />
              </div>
            ),
          )}
        </div>
      </article>
    </section>
  )
}

function DesignSystem() {
  return (
    <section className="content-grid two-column">
      <article className="panel wide">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">System craft</span>
            <h2>Component health</h2>
          </div>
          <button className="ghost-button" type="button">
            <Component size={17} />
            Tokens
          </button>
        </div>
        <div className="component-table">
          {componentRows.map((row) => (
            <div className="component-row" key={row.name}>
              <div>
                <strong>{row.name}</strong>
                <span>{row.state}</span>
              </div>
              <div className="progress-track">
                <i style={{ width: `${row.score}%` }} />
              </div>
              <b>{row.score}</b>
            </div>
          ))}
        </div>
      </article>

      <article className="panel">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">Color system</span>
            <h2>Token stack</h2>
          </div>
          <Palette size={20} />
        </div>
        <div className="token-stack">
          {palette.map((color) => (
            <div className="token-row" key={color}>
              <span style={{ backgroundColor: color }} />
              <code>{color}</code>
              <small>AA ready</small>
            </div>
          ))}
        </div>
      </article>

      <article className="panel wide">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">State design</span>
            <h2>Controls in context</h2>
          </div>
          <PanelLeft size={20} />
        </div>
        <div className="state-playground">
          <button className="primary-action" type="button">
            <Sparkles size={18} />
            Primary
          </button>
          <button className="secondary-action" type="button">
            <MessageSquareText size={18} />
            Secondary
          </button>
          <button className="icon-button" type="button" aria-label="Close">
            <X size={18} />
          </button>
        </div>
      </article>
    </section>
  )
}

function Workflow() {
  return (
    <section className="content-grid">
      <article className="panel wide">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">End-to-end flow</span>
            <h2>Case study board</h2>
          </div>
          <button className="ghost-button" type="button">
            <ArrowRight size={17} />
            Review
          </button>
        </div>
        <div className="kanban">
          {kanban.map((column) => (
            <div className="kanban-column" key={column.status}>
              <strong>{column.status}</strong>
              {column.items.map((item) => (
                <button className="task-card" key={item} type="button">
                  <span>{item}</span>
                  <Check size={16} />
                </button>
              ))}
            </div>
          ))}
        </div>
      </article>

      <article className="panel">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">Impact mix</span>
            <h2>Focus areas</h2>
          </div>
          <Grid3X3 size={20} />
        </div>
        <div className="bar-chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData.slice(1, 6)}>
              <CartesianGrid stroke="var(--grid)" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} width={30} />
              <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid var(--border)' }} />
              <Bar dataKey="systems" fill="var(--accent)" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>
    </section>
  )
}

export default App
