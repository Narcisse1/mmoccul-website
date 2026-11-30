import { useRef } from 'react'
import { CommunityBranchesSection } from '../sections/CommunityBranchesSection'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import './HomePage.css'

export const CommunityPage = () => {
  const pageRef = useRef(null)
  useRevealOnScroll(pageRef, '.home-reveal')

  return (
    <div className="home-page community-page" ref={pageRef}>
      <main>
        <CommunityBranchesSection showContactDetails />
      </main>
    </div>
  )
}
