import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Check,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  FileCheck2,
  Landmark,
  MapPin,
  PiggyBank,
  ShieldCheck,
  Smartphone,
  Users,
  Wallet,
  Zap,
} from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { Header } from '../sections/Header'
import { Footer } from '../sections/Footer'
import { useHeroParallax } from '../hooks/useHeroParallax'
import { usePointerAtmosphere } from '../hooks/usePointerAtmosphere'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { servicePages } from '../data/servicePages'
import servicesHero from '../assets/assets3/beautiful.jpg'
import debitCardImage from '../assets/assets4/Blue Bank Card Mockup.png'
import serviceBillPaymentsImage from '../assets/assets4/service-icons/Bills Paid, Dreams Made Real.png'
import serviceFixedDepositImage from '../assets/assets4/service-icons/Happy Couple Exploring Gold Investment.png'
import serviceSalaryImage from '../assets/assets4/service-icons/Salary Credited at Mmockmbie.png'
import serviceTransfersImage from '../assets/assets4/service-icons/Secure Transfers, Brighter Futures.png'
import serviceMobileBankingImage from '../assets/assets4/service-icons/Modern Banking App Showcase.png'
import serviceBusinessLoanImage from '../assets/assets4/service-icons/Small Shop Success with Mmockmbie Credit Union.png'
import servicePersonalLoanImage from '../assets/assets4/service-icons/Smiling Motorcyclist with Loan Approval.png'
import serviceSavingsImage from '../assets/assets4/service-icons/Saving Dreams, One Coin at a Time.png'
import './ServicesPage.css'

const serviceImages = {
  'savings-accounts': serviceSavingsImage,
  'personal-loans': servicePersonalLoanImage,
  'business-loans': serviceBusinessLoanImage,
  'mobile-banking': serviceMobileBankingImage,
  'money-transfer': serviceTransfersImage,
  'salary-accounts': serviceSalaryImage,
  'fixed-deposits': serviceFixedDepositImage,
  'bill-payments': serviceBillPaymentsImage,
}

const serviceLabels = {
  'savings-accounts': 'Build a savings habit',
  'personal-loans': 'Support for personal goals',
  'business-loans': 'Capital for your next step',
  'mobile-banking': 'Bank from wherever you are',
  'money-transfer': 'Move money with confidence',
  'salary-accounts': 'A simpler way to get paid',
  'fixed-deposits': 'Plan for long-term goals',
  'bill-payments': 'Everyday payments, made easier',
}

const serviceCards = [
  ...servicePages.map((service) => ({
    ...service,
    image: serviceImages[service.slug] || service.image,
    imageFit: 'contain',
    detail: `/services/${service.slug}`,
    label: serviceLabels[service.slug],
  })),
  {
    title: 'ATM & VISA Cards',
    description: 'Withdraw cash and make payments locally and internationally with your MMOCCUL VISA debit card.',
    icon: CreditCard,
    image: debitCardImage,
    detail: '/cards',
    label: 'Convenience for everyday spending',
    imageFit: 'contain',
  },
]

const servicePathways = [
  {
    eyebrow: 'For individuals and families',
    title: 'Save with purpose',
    description: 'Build steady saving habits, set money aside for future plans, and explore options for longer-term goals.',
    icon: PiggyBank,
    link: '/services/savings-accounts',
    action: 'Explore savings',
  },
  {
    eyebrow: 'For entrepreneurs',
    title: 'Grow your business',
    description: 'Explore financing and account services to support working capital and the next stage of your business.',
    icon: Landmark,
    link: '/services/business-loans',
    action: 'Explore business loans',
  },
  {
    eyebrow: 'For everyday banking',
    title: 'Stay connected',
    description: 'Use convenient account, transfer, and payment services at a branch or through available digital channels.',
    icon: Smartphone,
    link: '/services/mobile-banking',
    action: 'Explore mobile banking',
  },
]

const serviceSupport = [
  {
    eyebrow: 'Bank from your phone',
    title: 'Everyday banking, wherever you are',
    description: 'Explore MMOCCUL mobile banking for convenient account access and everyday transactions through your smartphone.',
    icon: Smartphone,
    link: '/services/mobile-banking',
    action: 'Discover mobile banking',
  },
  {
    eyebrow: 'Here when you need us',
    title: 'Get guidance from our team',
    description: 'Talk through your goals and questions with our team, or find a branch that is convenient for you.',
    icon: Users,
    link: '/contact',
    action: 'Talk to our team',
    secondaryLink: '/branches',
    secondaryAction: 'Find a branch',
  },
]

const advantages = [
  { title: 'Competitive interest rates', icon: Banknote },
  { title: 'Fast loan processing', icon: Zap },
  { title: 'Flexible repayment plans', icon: Wallet },
  { title: 'Member-owned institution', icon: PiggyBank },
  { title: 'COBAC regulated & secure', icon: ShieldCheck },
  { title: 'Growing digital solutions', icon: Smartphone },
  { title: 'Transparent fees', icon: Check },
  { title: 'Nationwide branch network', icon: MapPin },
]

const accessSteps = [
  {
    number: '01',
    title: 'Become a Member',
    description: 'Start your cooperative journey and get guidance on membership.',
    icon: Users,
  },
  {
    number: '02',
    title: 'Choose a Service',
    description: 'Explore the savings, financing, and payment options that fit your needs.',
    icon: Landmark,
  },
  {
    number: '03',
    title: 'Complete Requirements',
    description: 'Our team will explain the relevant documents and next steps.',
    icon: FileCheck2,
  },
  {
    number: '04',
    title: 'Start Benefiting',
    description: 'Access your selected service with support from MMOCCUL.',
    icon: ArrowRight,
  },
]

const ServicesHeading = ({ eyebrow, title, description, light = false }) => (
  <div className={`services-heading services-reveal${light ? ' services-heading--light' : ''}`}>
    <span className="services-heading__eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>
)

export const ServicesPage = () => {
  const pageRef = useRef(null)
  const [activeServiceCard, setActiveServiceCard] = useState(0)
  const [activeServicePathway, setActiveServicePathway] = useState(0)
  useHeroParallax(pageRef)
  usePointerAtmosphere(pageRef)
  useRevealOnScroll(pageRef, '.services-reveal')

  const changeServicePathway = (direction) => {
    setActiveServicePathway((current) => (
      (current + direction + servicePathways.length) % servicePathways.length
    ))
  }

  const changeServiceCard = (direction) => {
    setActiveServiceCard((current) => (
      (current + direction + serviceCards.length) % serviceCards.length
    ))
  }

  return (
    <div className="services-page" ref={pageRef}>
      <Header />
      <main>
        <section className="services-hero" aria-labelledby="services-hero-title">
          <div className="services-hero__image" style={{ backgroundImage: `url(${servicesHero})` }} aria-hidden="true" />
          <div className="services-hero__veil" aria-hidden="true" />
          <div className="services-shell services-hero__content">
            <span className="services-kicker services-kicker--hero"><i /> Our Services</span>
            <h1 id="services-hero-title">Complete Financial<br /><em>Solutions</em></h1>
            <p>Everything you need to save, borrow, transfer, and grow — designed for individuals, salary workers, and businesses.</p>
            <div className="services-hero__actions">
              <a className="services-button services-button--gold" href="#service-catalog">Explore Services <ArrowRight size={16} /></a>
              <Link className="services-button services-button--outline" to="/create-account">Become a Member <Users size={16} /></Link>
            </div>
            <div className="services-hero__trust">
              <span><ShieldCheck size={16} /> COBAC Licensed</span>
              <i />
              <span><PiggyBank size={16} /> Member-Owned</span>
              <i />
              <span><Check size={16} /> Competitive Rates</span>
            </div>
          </div>
          <div className="services-hero__bottom" aria-hidden="true" />
        </section>

        <section className="services-intro">
          <div className="services-shell services-intro__inner services-reveal">
            <span className="services-intro__mark"><Landmark size={24} /></span>
            <div>
              <span className="services-kicker">Financial services, centered on you</span>
              <p>At MMOCCUL we offer a full range of financial services tailored to the real needs of our members. From flexible savings and fast loans to mobile banking and money transfers, we provide reliable solutions that help you achieve your goals.</p>
            </div>
            <Link to="/contact" className="services-intro__link">Talk to our team <ArrowUpRight size={15} /></Link>
          </div>
        </section>

        <section className="services-catalog services-section" id="service-catalog">
          <div className="services-shell">
            <ServicesHeading
              eyebrow="Services for every stage"
              title="Find the right service for your goals"
              description="Explore practical cooperative financial services, built around the needs of members and their communities."
            />
            <div className="services-carousel services-reveal" role="region" aria-label="MMOCCUL services" aria-roledescription="carousel">
              <div className="services-carousel__stage" aria-live="polite">
                {serviceCards.map(({ title, description, icon: Icon, image, detail, label, imageFit }, index) => {
                  const slideCount = serviceCards.length
                  let offset = (index - activeServiceCard + slideCount) % slideCount
                  if (offset > slideCount / 2) offset -= slideCount
                  if (Math.abs(offset) > 1) return null

                  const active = offset === 0
                  const cardImageClass = `services-card__image${imageFit ? ` services-card__image--${imageFit}` : ''}`

                  return (
                    <article
                      className={`services-card services-card--slide${active ? ' services-card--active' : ` services-card--preview${offset < 0 ? ' is-previous' : ' is-next'}`}`}
                      key={title}
                      aria-label={active ? `${title}: ${description}` : `Show ${title}`}
                      role={active ? undefined : 'button'}
                      tabIndex={active ? undefined : 0}
                      onClick={active ? undefined : () => setActiveServiceCard(index)}
                      onKeyDown={active ? undefined : (event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          setActiveServiceCard(index)
                        }
                      }}
                    >
                      {active ? (
                        <div className="services-card__featured">
                          <div className={`${cardImageClass} services-card__featured-image`}>
                            <img
                              src={image}
                              alt={title}
                              loading="lazy"
                              decoding="async"
                            />
                            <span className="services-card__number">{String(index + 1).padStart(2, '0')}</span>
                            <span className="services-card__icon"><Icon size={21} /></span>
                          </div>
                          <div className="services-card__content">
                            <span className="services-card__label">{label}</span>
                            <h3>{title}</h3>
                            <p>{description}</p>
                            <div className="services-card__actions">
                              <Link to={detail} className="services-card__learn">
                                Learn more <ArrowRight size={15} />
                              </Link>
                              <Link to="/contact" className="services-card__ask" aria-label={`Enquire about ${title}`}>Enquire</Link>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className={`${cardImageClass} services-card__preview-image`}>
                          <img src={image} alt="" aria-hidden="true" loading="lazy" decoding="async" />
                          <span className="services-card__number">{String(index + 1).padStart(2, '0')}</span>
                        </div>
                      )}
                    </article>
                  )
                })}
              </div>
              <div className="services-carousel__controls" aria-label="Service catalogue controls">
                <button type="button" className="services-carousel__arrow" onClick={() => changeServiceCard(-1)} aria-label="Previous service">
                  <ChevronLeft size={20} />
                </button>
                <div className="services-carousel__dots" role="group" aria-label="Choose a service">
                  {serviceCards.map(({ title }, index) => (
                    <button
                      type="button"
                      key={title}
                      className={activeServiceCard === index ? 'is-active' : ''}
                      onClick={() => setActiveServiceCard(index)}
                      aria-label={`Show ${title}`}
                      aria-current={activeServiceCard === index ? 'true' : undefined}
                    />
                  ))}
                </div>
                <button type="button" className="services-carousel__arrow" onClick={() => changeServiceCard(1)} aria-label="Next service">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="services-pathways services-section" aria-label="Services for every stage">
          <div className="services-shell">
            <ServicesHeading
              eyebrow="Built around your plans"
              title="Start with what matters to you"
              description="Whether you are building a savings habit, growing a business, or managing everyday banking, explore a path that fits your needs."
            />
            <div className="services-pathways__carousel" role="region" aria-label="Services for every stage" aria-roledescription="carousel">
              <div className="services-pathways__stage" aria-live="polite">
                {servicePathways.map(({ eyebrow, title, description, icon: Icon, link, action }, index) => {
                  const slideCount = servicePathways.length
                  let offset = (index - activeServicePathway + slideCount) % slideCount
                  if (offset > slideCount / 2) offset -= slideCount

                  return (
                    <article
                      className={`services-pathway-slide${offset === 0 ? ' services-pathway-slide--active' : ` services-pathway-slide--preview${offset < 0 ? ' is-previous' : ' is-next'}`}`}
                      key={title}
                      aria-label={offset === 0 ? `${title}: ${description}` : `Show ${title}`}
                      role={offset === 0 ? undefined : 'button'}
                      tabIndex={offset === 0 ? undefined : 0}
                      onClick={offset === 0 ? undefined : () => setActiveServicePathway(index)}
                      onKeyDown={offset === 0 ? undefined : (event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          setActiveServicePathway(index)
                        }
                      }}
                    >
                      <div className="services-pathway-slide__inner">
                        <div className="services-pathway-slide__art" aria-hidden="true">
                          <span className="services-pathway-slide__orbit services-pathway-slide__orbit--one" />
                          <span className="services-pathway-slide__orbit services-pathway-slide__orbit--two" />
                          <span className="services-pathway-slide__art-icon"><Icon size={62} strokeWidth={1.4} /></span>
                          <span className="services-pathway-slide__art-number">{String(index + 1).padStart(2, '0')}</span>
                        </div>
                        <div className="services-pathway-slide__copy">
                          <span className="services-pathway__eyebrow">{eyebrow}</span>
                          <h3>{title}</h3>
                          <p>{description}</p>
                          {offset === 0 && (
                            <Link to={link} className="services-pathway__link">{action} <ArrowRight size={16} /></Link>
                          )}
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
              <div className="services-pathways__controls" aria-label="Service pathway controls">
                <button type="button" className="services-pathways__arrow" onClick={() => changeServicePathway(-1)} aria-label="Previous service pathway">
                  <ChevronLeft size={20} />
                </button>
                <div className="services-pathways__dots" role="group" aria-label="Choose a service pathway">
                  {servicePathways.map(({ title }, index) => (
                    <button
                      type="button"
                      key={title}
                      className={activeServicePathway === index ? 'is-active' : ''}
                      onClick={() => setActiveServicePathway(index)}
                      aria-label={`Show ${title}`}
                      aria-current={activeServicePathway === index ? 'true' : undefined}
                    />
                  ))}
                </div>
                <button type="button" className="services-pathways__arrow" onClick={() => changeServicePathway(1)} aria-label="Next service pathway">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="services-advantage services-section">
          <div className="services-advantage__glow services-advantage__glow--one" aria-hidden="true" />
          <div className="services-advantage__glow services-advantage__glow--two" aria-hidden="true" />
          <div className="services-shell services-advantage__inner">
            <ServicesHeading
              eyebrow="The MMOCCUL advantage"
              title="Service grounded in cooperative values"
              description="A member-first approach and trusted financial services help you move forward with confidence."
              light
            />
            <div className="services-advantage__grid">
              {advantages.map(({ title, icon: Icon }, index) => (
                <div className="services-advantage__item services-reveal" key={title} style={{ '--services-delay': `${(index % 4) * 55}ms` }}>
                  <span><Icon size={19} /></span>
                  <strong>{title}</strong>
                  <Check className="services-advantage__check" size={15} />
                </div>
              ))}
            </div>
            <div className="services-advantage__foot"><ShieldCheck size={15} /> Category 1 Microfinance Institution licensed by COBAC</div>
          </div>
        </section>

        <section className="services-support services-section">
          <div className="services-shell">
            <ServicesHeading
              eyebrow="Support that stays connected"
              title="Choose how you would like to bank"
              description="Use digital services for convenience and reach out to our team whenever you would like personal guidance."
            />
            <div className="services-support__grid">
              {serviceSupport.map(({ eyebrow, title, description, icon: Icon, link, action, secondaryLink, secondaryAction }, index) => (
                <article className={`services-support-card${index === 1 ? ' services-support-card--gold' : ''} services-reveal`} key={title} style={{ '--services-delay': `${index * 90}ms` }}>
                  <span className="services-support-card__icon"><Icon size={24} /></span>
                  <div className="services-support-card__copy">
                    <span>{eyebrow}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <div className="services-support-card__actions">
                      <Link to={link}>{action} <ArrowRight size={15} /></Link>
                      {secondaryLink && <Link to={secondaryLink}>{secondaryAction} <ArrowUpRight size={15} /></Link>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="services-access services-section">
          <div className="services-shell">
            <ServicesHeading
              eyebrow="Getting started"
              title="Four steps to access our services"
              description="Our team is here to guide you from membership through to using the services that suit you."
            />
            <div className="services-steps">
              {accessSteps.map(({ number, title, description, icon: Icon }, index) => (
                <article className="services-step services-reveal" key={number} style={{ '--services-delay': `${index * 75}ms` }}>
                  <span className="services-step__number">{number}</span>
                  <span className="services-step__icon"><Icon size={21} /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  {index < accessSteps.length - 1 && <ArrowRight className="services-step__connector" size={18} aria-hidden="true" />}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="services-cta">
          <div className="services-cta__pattern" aria-hidden="true" />
          <div className="services-shell services-cta__inner services-reveal">
            <span className="services-kicker services-kicker--hero"><i /> Move forward with MMOCCUL</span>
            <h2>Ready to get started?</h2>
            <p>Open an account or apply for a service today and experience reliable, member-focused banking.</p>
            <div className="services-cta__actions">
              <Link className="services-button services-button--gold" data-pointer-effect="magnetic" to="/create-account">Become a Member <ArrowRight size={16} /></Link>
              <Link className="services-button services-button--outline" to="/services/1">Apply for a Loan <Banknote size={16} /></Link>
              <Link className="services-cta__link" to="/contact">Contact Us <ArrowUpRight size={15} /></Link>
              <Link className="services-cta__link" to="/branches">Find a Branch <MapPin size={15} /></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <a className="services-whatsapp" href="https://wa.me/237680485488" target="_blank" rel="noopener noreferrer" aria-label="Chat with MMOCCUL on WhatsApp">
        <FaWhatsapp size={23} />
      </a>
    </div>
  )
}
