import { useEffect, useMemo, useRef, useState } from 'react'
import hero from './assets/hero.jpg'
import { T, LANGS } from './i18n.js'
import { CARS, BUDGETS, DAY_BUDGETS, CITIES, eur } from './data.js'
import * as Icon from './icons.jsx'

function useOutside(ref, onOut) {
  useEffect(() => {
    const h = (e) => ref.current && !ref.current.contains(e.target) && onOut()
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [ref, onOut])
}

function Logo() {
  return (
    <a href="#" className="logo" aria-label="DriveHub">
      <svg className="logo-swoosh" viewBox="0 0 190 22" aria-hidden="true">
        <defs>
          <linearGradient id="sw" x1="0" x2="1">
            <stop offset="0" stopColor="#e9c46a" stopOpacity=".2" />
            <stop offset=".35" stopColor="#f2d38a" />
            <stop offset="1" stopColor="#c9963e" />
          </linearGradient>
        </defs>
        <path d="M6 20 C 40 6, 80 2, 112 3 C 140 4, 160 10, 176 18 C 150 10, 120 7, 96 8 C 70 9, 40 13, 6 20 Z" fill="url(#sw)" />
      </svg>
      <span className="logo-text"><span>DRIVE</span><span className="gold">HUB</span></span>
    </a>
  )
}

function NavDropdown({ label, items }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useOutside(ref, () => setOpen(false))
  return (
    <div className="nav-dd" ref={ref} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button className="nav-link" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {label} <Icon.Chevron className={open ? 'rot' : ''} />
      </button>
      {open && (
        <div className="nav-menu">
          {items.map((it) => <a key={it} href="#">{it}</a>)}
        </div>
      )}
    </div>
  )
}

function Header({ t, lang, setLang, onSignIn }) {
  return (
    <header className="header">
      <div className="container header-in">
        <Logo />
        <span className="vsep" />
        <nav className="nav">
          <NavDropdown label={t.nav.buy} items={t.buyMenu} />
          <NavDropdown label={t.nav.rent} items={t.rentMenu} />
          <a className="nav-link" href="#">{t.nav.sell}</a>
          <a className="nav-link" href="#">{t.nav.how}</a>
        </nav>
        <div className="header-right">
          <div className="langs" role="group" aria-label="Language">
            {LANGS.map((l) => (
              <button key={l} className={'lang' + (l === lang ? ' active' : '')} onClick={() => setLang(l)}>{l}</button>
            ))}
          </div>
          <span className="vsep" />
          <button className="btn-gold signin" onClick={onSignIn}><Icon.User /> {t.signIn}</button>
        </div>
      </div>
    </header>
  )
}

function Select({ label, value, options, onChange, icon }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useOutside(ref, () => setOpen(false))
  const current = options.find((o) => o.value === value) || options[0]
  return (
    <div className="field" ref={ref}>
      <span className="field-label">{label}</span>
      <button type="button" className={'select' + (open ? ' open' : '')} onClick={() => setOpen((o) => !o)} aria-haspopup="listbox" aria-expanded={open}>
        {icon}
        <span className="select-val">{current.label}</span>
        <Icon.Chevron className={'select-chev' + (open ? ' rot' : '')} />
      </button>
      {open && (
        <ul className="select-menu" role="listbox">
          {options.map((o) => (
            <li key={o.value} role="option" aria-selected={o.value === value}
              className={o.value === value ? 'sel' : ''}
              onClick={() => { onChange(o.value); setOpen(false) }}>
              {o.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function SearchPanel({ t, mode, setMode, filters, setFilters, onSearch }) {
  const brands = [...new Set(CARS.map((c) => c.brand))]
  const models = CARS.filter((c) => filters.brand === 'all' || c.brand === filters.brand).map((c) => c.model)
  const budgets = mode === 'buy' ? BUDGETS : DAY_BUDGETS
  const set = (k) => (v) => setFilters((f) => ({ ...f, [k]: v, ...(k === 'brand' ? { model: 'all' } : {}) }))
  return (
    <div className="search">
      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={mode === 'buy'} className={'tab' + (mode === 'buy' ? ' active' : '')} onClick={() => setMode('buy')}>
          <Icon.Car /> {t.tabBuy}
        </button>
        <button role="tab" aria-selected={mode === 'rent'} className={'tab' + (mode === 'rent' ? ' active' : '')} onClick={() => setMode('rent')}>
          <Icon.Calendar /> {t.tabRent}
        </button>
      </div>
      <form className="search-box" onSubmit={(e) => { e.preventDefault(); onSearch() }}>
        <Select label={t.brand} value={filters.brand} onChange={set('brand')}
          options={[{ value: 'all', label: t.allBrands }, ...brands.map((b) => ({ value: b, label: b }))]} />
        <Select label={t.model} value={filters.model} onChange={set('model')}
          options={[{ value: 'all', label: t.allModels }, ...models.map((m) => ({ value: m, label: m }))]} />
        <Select label={mode === 'buy' ? t.budget : t.budgetDay} value={filters.budget} onChange={set('budget')}
          options={budgets.map((b) => ({ value: b.id, label: b.id === 'any' ? t.anyBudget : `${t.upTo} ${eur(b.max)}` }))} />
        <Select label={t.loc} value={filters.city} onChange={set('city')} icon={<Icon.Pin className="gold" size={15} />}
          options={CITIES.map((c) => ({ value: c, label: c }))} />
        <button type="submit" className="btn-gold search-btn">
          <Icon.Search /> {mode === 'buy' ? t.search : t.searchRent}
        </button>
      </form>
    </div>
  )
}

function CarCard({ car, mode, t, fav, toggleFav }) {
  return (
    <article className="card">
      <div className="card-img">
        <img src={car.img} alt={car.name} />
        <button className={'fav' + (fav ? ' on' : '')} aria-pressed={fav} aria-label="Favorite" onClick={() => toggleFav(car.id)}>
          <Icon.Heart filled={fav} />
        </button>
      </div>
      <div className="card-body">
        <img className="brand-logo" src={car.logo} alt={car.brand} style={{ width: car.logoW }} />
        <div className="card-info">
          <h3>{car.name}</h3>
          <p className="meta">
            <span>{car.year}</span><i /> <span>{car.fuel}</span><i /> <span>{car.km.toLocaleString('en-US')} km</span>
          </p>
        </div>
        <div className="price">
          {mode === 'buy' ? eur(car.price) : <>{eur(car.rent)}<small>{t.perDay}</small></>}
        </div>
      </div>
    </article>
  )
}

const FEATURE_ICONS = [Icon.Cart, Icon.CalendarBig, Icon.Handshake]

function loadFavs() {
  try { return JSON.parse(localStorage.getItem('dh-favs')) || [] } catch { return [] }
}

export default function App() {
  const [lang, setLang] = useState('RO')
  const [mode, setMode] = useState('buy')
  const empty = { brand: 'all', model: 'all', budget: 'any', city: 'Chișinău' }
  const [filters, setFilters] = useState(empty)
  const [applied, setApplied] = useState(empty)
  const [favs, setFavs] = useState(loadFavs)
  const [signIn, setSignIn] = useState(false)
  const resultsRef = useRef(null)
  const t = T[lang]

  useEffect(() => { try { localStorage.setItem('dh-favs', JSON.stringify(favs)) } catch {} }, [favs])
  useEffect(() => { document.documentElement.lang = lang.toLowerCase() }, [lang])

  const changeMode = (m) => { setMode(m); setFilters((f) => ({ ...f, budget: 'any' })); setApplied((f) => ({ ...f, budget: 'any' })) }
  const toggleFav = (id) => setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))

  const cars = useMemo(() => {
    const list = mode === 'buy' ? BUDGETS : DAY_BUDGETS
    const max = (list.find((b) => b.id === applied.budget) || list[0]).max
    return CARS.filter((c) =>
      (applied.brand === 'all' || c.brand === applied.brand) &&
      (applied.model === 'all' || c.model === applied.model) &&
      (mode === 'buy' ? c.price : c.rent) <= max &&
      c.city === applied.city)
  }, [applied, mode])
  const filtered = JSON.stringify(applied) !== JSON.stringify(empty)

  const search = () => {
    setApplied(filters)
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const reset = () => { setFilters(empty); setApplied(empty) }

  return (
    <div className="page">
      <Header t={t} lang={lang} setLang={setLang} onSignIn={() => setSignIn(true)} />

      <section className="hero">
        <div className="hero-img" style={{ backgroundImage: `url(${hero})` }} />
        <div className="container hero-in">
          <h1>{t.h1a}<em>{t.h1b}</em><br />{t.h1c}</h1>
          <p className="hero-sub">{t.sub}</p>
          <span className="hero-rule" />
          <p className="hero-loc"><Icon.Pin className="gold" size={17} /> {t.location}</p>
          <SearchPanel t={t} mode={mode} setMode={changeMode} filters={filters} setFilters={setFilters} onSearch={search} />
        </div>
      </section>

      <section className="container featured" ref={resultsRef}>
        <div className="sec-head">
          <h2>{t.featured}</h2>
          {filtered && <span className="count">{t.results(cars.length)}</span>}
          <a href="#" className="see-all" onClick={(e) => { e.preventDefault(); reset() }}>{t.seeAll} <Icon.Arrow /></a>
        </div>
        {cars.length ? (
          <div className="cards">
            {cars.map((c) => <CarCard key={c.id} car={c} mode={mode} t={t} fav={favs.includes(c.id)} toggleFav={toggleFav} />)}
          </div>
        ) : (
          <div className="empty">
            <p>{t.noResults}</p>
            <button className="btn-outline" onClick={reset}>{t.reset}</button>
          </div>
        )}
      </section>

      <section className="container features">
        {t.features.map(([title, text], i) => {
          const Ico = FEATURE_ICONS[i]
          return (
            <a href="#" key={i} className="feature" onClick={(e) => { e.preventDefault(); if (i < 2) { changeMode(i ? 'rent' : 'buy'); window.scrollTo({ top: 0, behavior: 'smooth' }) } }}>
              <Ico className="gold feat-ico" />
              <div><h3>{title}</h3><p>{text}</p></div>
              <Icon.ChevronRight className="feat-arrow" />
            </a>
          )
        })}
      </section>

      {signIn && (
        <div className="modal-bg" onMouseDown={(e) => e.target === e.currentTarget && setSignIn(false)}>
          <form className="modal" onSubmit={(e) => { e.preventDefault(); setSignIn(false) }}>
            <h3>{t.signInTitle}</h3>
            <label>{t.email}<input type="email" required placeholder="nume@exemplu.md" autoFocus /></label>
            <label>{t.password}<input type="password" required /></label>
            <button className="btn-gold" type="submit">{t.enter}</button>
            <button type="button" className="btn-outline" onClick={() => setSignIn(false)}>{t.close}</button>
            <small>{t.demoNote}</small>
          </form>
        </div>
      )}
    </div>
  )
}
