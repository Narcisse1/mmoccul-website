import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  FileCheck2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Smartphone,
  Users,
  Wallet,
} from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { Header } from '../sections/Header'
import { Footer } from '../sections/Footer'
import { useHeroParallax } from '../hooks/useHeroParallax'
import { usePointerAtmosphere } from '../hooks/usePointerAtmosphere'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { branches, currentBranches, branchPhone, branchAddress, branchDirectionsUrl } from '../data/branches'
import branchHero from '../assets/assets3/community.png'
import branchMapImage from '../assets/assets4/optimized/cameroon-branches.png'
import './BranchesPage.css'

const openingHours = 'Mon–Sat 8:00am – 4:30pm'
export { branches }

const mapEmbedUrl = (branch) => `https://maps.google.com/maps?q=${encodeURIComponent(branch ? branchAddress(branch) : 'MMOCCUL branches, Cameroon')}&z=${branch ? 15 : 6}&output=embed`

const activities = [
  { title: 'Open an account', icon: Users },
  { title: 'Apply for a loan', icon: Banknote },
  { title: 'Make deposits & withdrawals', icon: Wallet },
  { title: 'Activate mobile banking', icon: Smartphone },
  { title: 'Get financial advice', icon: MessageCircle },
  { title: 'Update account information', icon: FileCheck2 },
]

const BranchHeading = ({ eyebrow, title, description }) => (
  <div className="branches-heading branches-reveal">
    <span className="branches-heading__eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>
)

export const BranchesPage = () => {
  const pageRef = useRef(null)
  const [search, setSearch] = useState('')
  const [selectedCity, setSelectedCity] = useState('All')
  const [selectedBranchId, setSelectedBranchId] = useState(3)
  const [activeBranchId, setActiveBranchId] = useState(3)
  const [swipeDirection, setSwipeDirection] = useState('next')
  const [swipePhase, setSwipePhase] = useState('idle')
  const swipeStartX = useRef(null)
  const swipeTimer = useRef(null)
  const selectedBranch = branches.find((branch) => branch.id === selectedBranchId)
  const cities = useMemo(() => [...new Set(branches.map((branch) => branch.city))], [])
  const filteredBranches = useMemo(() => {
    const term = search.trim().toLocaleLowerCase()
    return branches.filter((branch) => {
      const matchesCity = selectedCity === 'All' || branch.city === selectedCity
      const matchesSearch = !term || `${branch.name} ${branch.address} ${branch.city}`.toLocaleLowerCase().includes(term)
      return matchesCity && matchesSearch
    })
  }, [search, selectedCity])
  const activeBranchIndex = Math.max(0, filteredBranches.findIndex((branch) => branch.id === activeBranchId))
  const activeBranch = filteredBranches[activeBranchIndex]

  useHeroParallax(pageRef)
  usePointerAtmosphere(pageRef)
  useRevealOnScroll(pageRef, '.branches-reveal', filteredBranches.map((branch) => branch.id).join(':'))

  useEffect(() => {
    if (!filteredBranches.length || filteredBranches.some((branch) => branch.id === activeBranchId)) return
    setActiveBranchId(filteredBranches[0].id)
    setSelectedBranchId(filteredBranches[0].id)
  }, [activeBranchId, filteredBranches])

  useEffect(() => () => window.clearTimeout(swipeTimer.current), [])

  const focusBranch = (branch) => {
    setSelectedBranchId(branch.id)
    if (filteredBranches.some((visibleBranch) => visibleBranch.id === branch.id)) setActiveBranchId(branch.id)
  }

  const showBranch = (index, direction = 'next') => {
    if (!filteredBranches.length || swipePhase !== 'idle') return
    const nextIndex = (index + filteredBranches.length) % filteredBranches.length
    const nextBranch = filteredBranches[nextIndex]
    if (nextBranch.id === activeBranchId) return
    setSwipeDirection(direction)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActiveBranchId(nextBranch.id)
      setSelectedBranchId(nextBranch.id)
      return
    }

    setSwipePhase('exit')
    swipeTimer.current = window.setTimeout(() => {
      setActiveBranchId(nextBranch.id)
      setSelectedBranchId(nextBranch.id)
      setSwipePhase('enter')
      swipeTimer.current = window.setTimeout(() => setSwipePhase('idle'), 440)
    }, 220)
  }

  const handleSwipeStart = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    swipeStartX.current = event.clientX
  }

  const handleSwipeEnd = (event) => {
    if (swipeStartX.current === null) return
    const distance = event.clientX - swipeStartX.current
    swipeStartX.current = null
    if (Math.abs(distance) < 48 || filteredBranches.length < 2) return
    const direction = distance < 0 ? 'next' : 'previous'
    showBranch(activeBranchIndex + (direction === 'next' ? 1 : -1), direction)
  }

  return (
    <div className="branches-page" ref={pageRef}>
      <Header />
      <main>
        <section className="branches-hero" aria-labelledby="branches-hero-title">
          <div className="branches-hero__image" style={{ backgroundImage: `url(${branchHero})` }} aria-hidden="true" />
          <div className="branches-hero__veil" aria-hidden="true" />
          <div className="branches-shell branches-hero__content">
            <div className="branches-hero__copy">
              <span className="branches-kicker branches-kicker--hero"><i /> Our Branches</span>
              <h1 id="branches-hero-title">Find a Branch<br /><em>Near You</em></h1>
              <p>MMOCCUL has {branches.length}+ branch locations across Cameroon, including {currentBranches.length} operating branches and a Douala Akwa branch coming soon.</p>
              <div className="branches-hero__trust">
                <span><Building2 size={15} /> {branches.length}+ Branches</span><i />
                <span><MapPin size={15} /> Nationwide Network</span><i />
                <span><ShieldCheck size={15} /> COBAC Licensed</span><i />
                <span><Clock3 size={15} /> Douala Akwa Coming Soon</span>
              </div>
            </div>
            <figure className="branches-hero__map">
              <img src={branchMapImage} alt="Satellite map showing MMOCCUL branch locations across Cameroon" fetchPriority="high" decoding="async" />
              <figcaption>Visit a branch near you</figcaption>
            </figure>
          </div>
          <div className="branches-hero__bottom" aria-hidden="true" />
        </section>

        <section className="branches-stats">
          <div className="branches-shell branches-stats__grid">
            {[
              { value: String(branches.length), label: 'Branches', icon: Building2 },
              { value: 'Damas', label: 'Head Office', icon: MapPin },
              { value: '5+', label: 'Regions served', icon: Users },
              { value: 'Douala Akwa', label: 'Coming soon', icon: Clock3 },
            ].map(({ value, label, icon: Icon }, index) => (
              <article className="branches-stat branches-reveal" key={label} style={{ '--branches-delay': `${index * 60}ms` }}>
                <span className="branches-stat__icon"><Icon size={19} /></span>
                <strong>{value}</strong>
                <small>{label}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="branches-directory branches-section" id="branch-directory">
          <div className="branches-shell">
            <BranchHeading
              eyebrow="Our network"
              title="Find your nearest branch"
              description="Explore current branches and the upcoming Douala Akwa location to find addresses, opening hours, and directions."
            />
            <div className="branches-filters branches-reveal">
              <label className="branches-search">
                <MapPin size={17} aria-hidden="true" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by branch, city, or address"
                  aria-label="Search branches"
                />
              </label>
              <label className="branches-city-filter">
                <span>City</span>
                <select value={selectedCity} onChange={(event) => setSelectedCity(event.target.value)} aria-label="Filter branches by city">
                  <option value="All">All locations</option>
                  {cities.map((city) => <option value={city} key={city}>{city}</option>)}
                </select>
              </label>
              <span className="branches-results">{filteredBranches.length} {filteredBranches.length === 1 ? 'branch' : 'branches'}</span>
            </div>

            {filteredBranches.length > 0 ? (
              <div className={`branches-carousel branches-reveal branches-carousel--${swipeDirection}`} role="region" aria-label="MMOCCUL branch locations" aria-roledescription="carousel">
                <div
                  className="branches-carousel__stage"
                  onPointerDown={handleSwipeStart}
                  onPointerUp={handleSwipeEnd}
                  onPointerCancel={() => { swipeStartX.current = null }}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowRight') showBranch(activeBranchIndex + 1, 'next')
                    if (event.key === 'ArrowLeft') showBranch(activeBranchIndex - 1, 'previous')
                  }}
                  tabIndex={0}
                  aria-label="Swipe or use the arrow keys to browse branches"
                >
                  <article className={`branch-card${activeBranch.headOffice ? ' branch-card--head-office' : ''}${activeBranch.id === selectedBranchId ? ' branch-card--selected' : ''}${swipePhase !== 'idle' ? ` branch-card--${swipePhase}` : ''}`} key={activeBranch.id} role="group" aria-roledescription="slide" aria-label={`Branch ${activeBranchIndex + 1} of ${filteredBranches.length}`}>
                    <div className="branch-card__top">
                      <span className="branch-card__icon"><MapPin size={19} /></span>
                      {activeBranch.headOffice && <span className="branch-card__badge"><ShieldCheck size={12} /> Head Office</span>}
                      {activeBranch.openingYear && <span className="branch-card__badge"><Clock3 size={12} /> Opening {activeBranch.openingYear}</span>}
                      {!activeBranch.headOffice && !activeBranch.openingYear && <span className="branch-card__number">{String(activeBranch.id).padStart(2, '0')}</span>}
                    </div>
                    <span className="branch-card__eyebrow">MMOCCUL branch</span>
                    <h3><Link to={`/branches/${activeBranch.slug}`}>{activeBranch.name}</Link></h3>
                    <div className="branch-card__info">
                      <div className="branch-card__row">
                        <MapPin size={15} />
                        <span>{activeBranch.address}</span>
                      </div>
                      <div className="branch-card__row">
                        <Phone size={15} />
                        <a href={`tel:${branchPhone(activeBranch.phone)}`}>+237 {activeBranch.phone}</a>
                      </div>
                      <div className="branch-card__row">
                        <Clock3 size={15} />
                        <span>{openingHours}</span>
                      </div>
                    </div>
                    <div className="branch-card__actions">
                      <a href={`tel:${branchPhone(activeBranch.phone)}`} className="branch-card__call"><Phone size={14} /> Call</a>
                      <a href={branchDirectionsUrl(activeBranch)} target="_blank" rel="noopener noreferrer" className="branch-card__directions"><MapPin size={14} /> Get Directions <ArrowUpRight size={13} /></a>
                      <button type="button" className="branch-card__map" onClick={() => focusBranch(activeBranch)} aria-label={`Show ${activeBranch.name} on map`} aria-pressed={activeBranch.id === selectedBranchId}>Map</button>
                    </div>
                    <Link to={`/branches/${activeBranch.slug}`} className="branch-card__details">Branch details <ArrowRight size={13} /></Link>
                  </article>
                </div>
                <div className="branches-carousel__controls" aria-label="Branch carousel controls">
                  <span className="branches-carousel__count" aria-live="polite">
                    <strong>{String(activeBranchIndex + 1).padStart(2, '0')}</strong>
                    <i />
                    {String(filteredBranches.length).padStart(2, '0')} branches
                  </span>
                  <div className="branches-carousel__dots" aria-label="Choose a branch">
                    {filteredBranches.map((branch, index) => (
                      <button
                        type="button"
                        key={branch.id}
                        className={index === activeBranchIndex ? 'is-active' : ''}
                        aria-label={`Show branch ${index + 1}: ${branch.name}`}
                        aria-current={index === activeBranchIndex ? 'step' : undefined}
                        onClick={() => showBranch(index, index >= activeBranchIndex ? 'next' : 'previous')}
                      />
                    ))}
                  </div>
                  <div className="branches-carousel__arrows">
                    <button type="button" aria-label="Show previous branch" onClick={() => showBranch(activeBranchIndex - 1, 'previous')}>
                      <ChevronLeft size={19} />
                    </button>
                    <button type="button" aria-label="Show next branch" onClick={() => showBranch(activeBranchIndex + 1, 'next')}>
                      <ChevronRight size={19} />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="branches-empty">
                <MapPin size={27} />
                <h3>No branches found</h3>
                <p>Try another search or choose a different location.</p>
                <button type="button" onClick={() => { setSearch(''); setSelectedCity('All') }}>Clear filters</button>
              </div>
            )}
          </div>
        </section>

        <section className="branches-map branches-section">
          <div className="branches-shell">
            <BranchHeading
              eyebrow="Plan your visit"
              title="Locate us on the map"
              description={selectedBranch ? `Showing ${selectedBranch.name}. Select another branch to update the map.` : 'Explore MMOCCUL branches across Cameroon.'}
            />
            <div className="branches-map__panel branches-reveal">
              <div className="branches-map__frame">
                <iframe
                  title={selectedBranch ? `Map showing ${selectedBranch.name}` : 'Map showing MMOCCUL branches in Cameroon'}
                  src={mapEmbedUrl(selectedBranch)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <span className="branches-map__overlay-label"><MapPin size={14} /> {selectedBranch ? selectedBranch.name : 'MMOCCUL in Cameroon'}</span>
              </div>
              <div className="branches-map__sidebar">
                <span className="branches-kicker">Choose a branch</span>
                <div className="branches-map__list">
                  {branches.map((branch) => (
                    <button
                      type="button"
                      className={`branches-map__option${branch.id === selectedBranchId ? ' is-selected' : ''}`}
                      onClick={() => focusBranch(branch)}
                      key={branch.id}
                    >
                      <span><MapPin size={14} /></span>
                      <span><strong>{branch.name}</strong><small>{branch.city}</small></span>
                      <ArrowRight size={14} />
                    </button>
                  ))}
                </div>
                {selectedBranch && (
                  <a className="branches-map__directions" href={branchDirectionsUrl(selectedBranch)} target="_blank" rel="noopener noreferrer">
                    Get directions <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="branches-activities branches-section">
          <div className="branches-shell">
            <BranchHeading
              eyebrow="Here to help"
              title="What you can do at our branches"
              description="Visit your nearest branch for guidance and support with everyday financial needs."
            />
            <div className="branches-activities__grid">
              {activities.map(({ title, icon: Icon }, index) => (
                <article className="branches-activity branches-reveal" key={title} style={{ '--branches-delay': `${(index % 3) * 55}ms` }}>
                  <span><Icon size={20} /></span>
                  <strong>{title}</strong>
                  <Check size={15} className="branches-activity__check" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="branches-cta">
          <div className="branches-cta__pattern" aria-hidden="true" />
          <div className="branches-shell branches-cta__inner branches-reveal">
            <span className="branches-kicker branches-kicker--hero"><i /> We’re here to help</span>
            <h2>Need help finding a branch?</h2>
            <p>Contact our customer care team and we will guide you to the nearest branch.</p>
            <div className="branches-cta__actions">
              <a className="branches-button branches-button--gold" data-pointer-effect="magnetic" href="tel:+237675952741"><Phone size={15} /> Call Customer Care</a>
              <Link className="branches-button branches-button--outline" to="/contact"><MessageCircle size={15} /> Send a Message</Link>
              <Link className="branches-cta__link" to="/create-account">Become a Member <ArrowRight size={15} /></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <a className="branches-whatsapp" href="https://wa.me/237680485488" target="_blank" rel="noopener noreferrer" aria-label="Chat with MMOCCUL on WhatsApp">
        <FaWhatsapp size={23} />
      </a>
    </div>
  )
}
