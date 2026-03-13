import { forwardRef } from 'react'
import { getPlaylistUrl } from '../lib/audius'

const Nav = forwardRef(function Nav({
  navDark,
  isMenuOpen,
  toggleMenu,
  menuBtnRef,
  onMenuLinkClick,
}, ref) {
  return (
    <>
      <nav ref={ref} className={`${navDark ? 'nav-dark' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
        <div className="logo">HER FREQUENCY.</div>
        <div className="nav-center-links">
          <a href="#hero" onClick={(e) => onMenuLinkClick(e, '#hero')}>Home</a>
          <a href="#movement" onClick={(e) => onMenuLinkClick(e, '#movement')}>The Movement</a>
          <a href="#artists" onClick={(e) => onMenuLinkClick(e, '#artists')}>Artists</a>
          <a href="#playlist" onClick={(e) => onMenuLinkClick(e, '#playlist')}>Listen</a>
        </div>
        <div className="nav-right">
          <a
            href={getPlaylistUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="book-btn"
          >
            Listen on Audius
          </a>
          <button className="menu-btn menu-btn-text" ref={menuBtnRef} onClick={toggleMenu}>
            {isMenuOpen ? 'Close' : 'Menu'}
          </button>
          <div className="hamburger" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      <div className="menu-overlay">
        <div className="menu-links">
          <a href="#hero" className="menu-link" onClick={(e) => onMenuLinkClick(e, '#hero')}>
            <span>Home</span>
          </a>
          <a href="#movement" className="menu-link" onClick={(e) => onMenuLinkClick(e, '#movement')}>
            <span>The Movement</span>
          </a>
          <a href="#artists" className="menu-link" onClick={(e) => onMenuLinkClick(e, '#artists')}>
            <span>Artists</span>
          </a>
          <a href="#playlist" className="menu-link" onClick={(e) => onMenuLinkClick(e, '#playlist')}>
            <span>Listen</span>
          </a>
          <a href="#impact" className="menu-link" onClick={(e) => onMenuLinkClick(e, '#impact')}>
            <span>Her Impact</span>
          </a>
        </div>
        <div className="menu-info">
          <p>Women's History Month 2026</p>
          <p>Powered by Audius</p>
        </div>
      </div>
    </>
  )
})

export default Nav
