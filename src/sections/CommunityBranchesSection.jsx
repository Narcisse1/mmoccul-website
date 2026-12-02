import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Building2, Clock3, MapPin, Phone } from 'lucide-react'
import { branchDirectionsUrl, branchPhone, branches } from '../data/branches'
import cameroonBranchMapImage from '../assets/assets4/optimized/cameroon-branches.png'
import cameroonRegionMapImage from '../assets/assets4/service-icons/Cameroon Blue Regional Map.png'

const branchMapPoints = [
  { id: 1, x: 41.5, y: 73.5 },
  { id: 2, x: 48.5, y: 73.8 },
  { id: 3, x: 44.5, y: 79 },
  { id: 4, x: 14.5, y: 79 },
  { id: 5, x: 21, y: 82.5 },
  { id: 6, x: 26, y: 66 },
  { id: 7, x: 20.5, y: 64.7 },
  { id: 8, x: 6.8, y: 74.6 },
  { id: 9, x: 27.5, y: 67.7 },
  { id: 10, x: 10, y: 69 },
  { id: 11, x: 67, y: 77.2 },
  { id: 12, x: 25, y: 70.4 },
  { id: 13, x: 20, y: 90.5 },
  { id: 14, x: 10.5, y: 76 },
]

const featuredBranchIds = [3, 4, 7, 12, 14]

export const CommunityBranchesSection = ({ isCurrent = false, showContactDetails = false }) => {
  const [selectedBranchId, setSelectedBranchId] = useState(3)

  return (
    <section
      id="home-scene-branches"
      className={`home-branches home-section home-scene home-reveal${isCurrent ? ' is-current' : ''}`}
      aria-labelledby="community-branches-title"
    >
      <div className="home-shell">
        <div className="home-heading home-heading--center home-reveal">
          <span className="home-heading__eyebrow">Here for your community</span>
          <h2 id="community-branches-title">Closer to you, across Cameroon</h2>
          <p>Explore our current branch locations, plus our upcoming Douala Akwa branch.</p>
        </div>
        <div className="home-branches__layout">
          <div className="home-branches__map" role="group" aria-label={`Illustrated map of Cameroon showing ${branches.length} MMOCCUL branch locations, including Limbe`}>
            <div className="home-branches__map-glow" aria-hidden="true" />
            <div className="home-branches__map-art">
              <img src={cameroonRegionMapImage} alt="" aria-hidden="true" />
              {branchMapPoints.map(({ id, x, y }, index) => {
                const branch = branches.find((item) => item.id === id)
                if (!branch) return null
                return (
                  <button
                    type="button"
                    key={id}
                    className={`home-branch-pin${branch.openingYear ? ' home-branch-pin--upcoming' : ''}${selectedBranchId === id ? ' is-selected' : ''}`}
                    style={{ '--pin-x': `${x}%`, '--pin-y': `${y}%`, '--pin-delay': `${index * 100}ms` }}
                    onClick={() => setSelectedBranchId(id)}
                    aria-label={`Select ${branch.name}${branch.openingYear ? `, opening in ${branch.openingYear}` : ''}`}
                    aria-pressed={selectedBranchId === id}
                  >
                    <MapPin size={18} fill="currentColor" strokeWidth={2.5} />
                  </button>
                )
              })}
            </div>
            <span className="home-branches__map-label"><MapPin size={13} /> MMOCCUL · Cameroon</span>
            <span className="home-branches__map-caption"><span>{String(branches.length).padStart(2, '0')}</span> branch locations</span>
          </div>
          <div className="home-branches__aside">
            <div className={`home-branches__details${showContactDetails ? ' home-branches__details--contact' : ''}`} aria-live="polite">
              {(() => {
                const branch = branches.find((item) => item.id === selectedBranchId) || branches[0]
                return (
                  <>
                    <span className="home-branches__eyebrow"><Building2 size={15} /> Selected branch</span>
                    <h3>{branch.name}</h3>
                    {branch.openingYear && <span className="home-branches__upcoming">Opening in {branch.openingYear}</span>}
                    <p><MapPin size={15} /> {branch.address}</p>
                    {showContactDetails && (
                      <div className="home-branches__contact">
                        {branch.phone && (
                          <div className="home-branches__contact-row">
                            <Phone size={15} aria-hidden="true" />
                            <span><small>Call this branch</small><a href={`tel:${branchPhone(branch.phone)}`}>+237 {branch.phone}</a></span>
                          </div>
                        )}
                        <div className="home-branches__contact-row">
                          <Clock3 size={15} aria-hidden="true" />
                          <span><small>Opening hours</small><strong>Mon–Sat, 8:00am – 4:30pm</strong></span>
                        </div>
                        <a className="home-branches__directions-link" href={branchDirectionsUrl(branch)} target="_blank" rel="noopener noreferrer">
                          <MapPin size={14} /> Get directions <ArrowUpRight size={13} />
                        </a>
                      </div>
                    )}
                    <Link className="home-branches__details-link" to={`/branches/${branch.slug}`}>View branch details <ArrowRight size={15} /></Link>
                  </>
                )
              })()}
            </div>
            <figure className="home-branches__map-preview home-reveal" style={{ '--home-delay': '100ms' }}>
              <img src={cameroonBranchMapImage} alt="MMOCCUL branch locations across Cameroon" loading="lazy" decoding="async" />
              <figcaption>
                <span>Visit a branch near you</span>
                <small>{branches.length} branch locations</small>
              </figcaption>
            </figure>
          </div>
        </div>
        <div className="home-branch-cards" aria-label="Featured MMOCCUL branches">
          {featuredBranchIds.map((id, index) => {
            const branch = branches.find((item) => item.id === id)
            if (!branch) return null
            return (
              <Link
                className={`home-branch-card${selectedBranchId === id ? ' is-selected' : ''}`}
                to={`/branches/${branch.slug}`}
                key={branch.id}
                style={{ '--branch-card-delay': `${index * 75}ms` }}
                onMouseEnter={() => setSelectedBranchId(branch.id)}
                onFocus={() => setSelectedBranchId(branch.id)}
              >
                <span className="home-branch-card__visual" aria-hidden="true">
                  <Building2 className="home-branch-card__building" size={25} />
                  <MapPin className="home-branch-card__pin" size={14} fill="currentColor" />
                </span>
                <span className="home-branch-card__copy"><strong>{branch.city}</strong><small>{branch.openingYear ? `Opening ${branch.openingYear}` : branch.headOffice ? 'Head office' : branch.name.replace(`${branch.city} – `, '').replace(' Branch', ' branch')}</small></span>
                <ArrowUpRight className="home-branch-card__arrow" size={16} />
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
