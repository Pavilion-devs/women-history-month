import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from '@studio-freight/lenis'

import { fetchPlaylist } from './lib/audius'
import { useAudioPlayer } from './hooks/useAudioPlayer'

import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Movement from './components/Movement'
import ArtistSpotlight from './components/ArtistSpotlight'
import PlaylistPlayer from './components/PlaylistPlayer'
import AudioPlayerBar from './components/AudioPlayerBar'
import HerImpact from './components/HerImpact'
import ArtworkGallery from './components/ArtworkGallery'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [navDark, setNavDark] = useState(false)
  const [playlistData, setPlaylistData] = useState(null)
  const [isLoaded, setIsLoaded] = useState(false)

  const lenisRef = useRef(null)
  const menuTlRef = useRef(null)
  const menuBtnRef = useRef(null)
  const navRef = useRef(null)
  const galleryScrollRef = useRef(null)

  const tracks = playlistData?.tracks || []
  const player = useAudioPlayer(tracks)

  // Fetch playlist data
  useEffect(() => {
    fetchPlaylist()
      .then(data => {
        setPlaylistData(data)
      })
      .catch(err => {
        console.error('Failed to load playlist:', err)
        setIsLoaded(true)
      })
  }, [])

  // Init animations after data loads
  useEffect(() => {
    if (!playlistData) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    })

    lenisRef.current = lenis
    window.lenis = lenis

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    // Loader animation
    const tlLoader = gsap.timeline({
      onComplete: () => setIsLoaded(true),
    })

    tlLoader.to('.loader-bar', {
      width: '100%',
      duration: 1.5,
      ease: 'power2.inOut',
    })
    .to('.loader', {
      yPercent: -100,
      duration: 0.8,
      ease: 'power4.inOut',
    })
    .to('.hero-title .hero-line span', {
      y: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power4.out',
    }, '-=0.6')
    .fromTo('.hero-stats', { opacity: 0, y: 20 }, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.4')

    // Menu timeline
    menuTlRef.current = gsap.timeline({ paused: true })
    menuTlRef.current.to('.menu-overlay', {
      visibility: 'visible',
      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      duration: 0.8,
      ease: 'power4.inOut',
    })
    .to('.menu-link span', {
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
    }, '-=0.4')

    // Hero background parallax
    gsap.to('.hero-bg', {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })

    // Marquee
    let currentScroll = 0
    let isScrollingDown = true

    const tween = gsap.to('.marquee-track', {
      xPercent: -25,
      repeat: -1,
      duration: 20,
      ease: 'none',
    })

    const handleScroll = () => {
      if (window.pageYOffset > currentScroll) {
        isScrollingDown = true
      } else {
        isScrollingDown = false
      }
      gsap.to(tween, { timeScale: isScrollingDown ? 1 : -1, duration: 0.5 })
      currentScroll = window.pageYOffset

      const heroSection = document.querySelector('.hero')
      const workSection = document.querySelector('.work')
      const footerSection = document.querySelector('footer')
      const playlistSection = document.querySelector('.playlist-section')
      const navHeight = 80
      let isDark = false

      ;[heroSection, workSection, footerSection, playlistSection].forEach(section => {
        if (section) {
          const rect = section.getBoundingClientRect()
          if (rect.top <= navHeight && rect.bottom >= 0) isDark = true
        }
      })
      setNavDark(isDark)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    // Scroll-triggered reveals
    const revealTexts = document.querySelectorAll('.reveal-text')
    revealTexts.forEach(text => {
      gsap.fromTo(text,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: text,
            start: 'top 85%',
          },
        }
      )
    })

    // About/Movement image parallax
    gsap.fromTo('.reveal-image-wrapper img',
      { scale: 1.4 },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.reveal-image-wrapper',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    )

    // Artist cards reveal
    gsap.fromTo('.artist-card',
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.work',
          start: 'top 80%',
        },
      }
    )

    // Playlist section reveal
    gsap.fromTo('.playlist-container',
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.playlist-section',
          start: 'top 80%',
        },
      }
    )

    // Gallery items reveal
    gsap.fromTo('.gallery-item',
      { x: 80, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.gallery-section',
          start: 'top 80%',
        },
      }
    )

    // Testimonial cards reveal
    gsap.fromTo('.testimonial-card',
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.clients-section',
          start: 'top 80%',
        },
      }
    )

    // Footer reveal
    gsap.fromTo('.footer-cta span',
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.1,
        immediateRender: false,
        scrollTrigger: {
          trigger: '.footer-top',
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    )

    gsap.fromTo('.footer-col',
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.1,
        immediateRender: false,
        scrollTrigger: {
          trigger: '.footer-grid',
          start: 'top 90%',
        },
      }
    )

    // Magnetic menu button
    const menuBtn = menuBtnRef.current
    if (menuBtn) {
      const handleMouseMove = (e) => {
        const rect = menuBtn.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2
        gsap.to(menuBtn, { x: x * 0.3, y: y * 0.3, duration: 0.3 })
      }
      const handleMouseLeave = () => {
        gsap.to(menuBtn, { x: 0, y: 0, duration: 0.3 })
      }
      menuBtn.addEventListener('mousemove', handleMouseMove)
      menuBtn.addEventListener('mouseleave', handleMouseLeave)

      return () => {
        lenis.destroy()
        ScrollTrigger.getAll().forEach(st => st.kill())
        window.removeEventListener('scroll', handleScroll)
        menuBtn.removeEventListener('mousemove', handleMouseMove)
        menuBtn.removeEventListener('mouseleave', handleMouseLeave)
      }
    }

    return () => {
      lenis.destroy()
      ScrollTrigger.getAll().forEach(st => st.kill())
      window.removeEventListener('scroll', handleScroll)
    }
  }, [playlistData])

  const toggleMenu = () => {
    if (!isMenuOpen) {
      menuTlRef.current?.play()
      lenisRef.current?.stop()
    } else {
      menuTlRef.current?.reverse()
      lenisRef.current?.start()
    }
    setIsMenuOpen(!isMenuOpen)
  }

  const handleMenuLinkClick = (e, targetId) => {
    e.preventDefault()
    const targetSection = document.querySelector(targetId)
    if (isMenuOpen) toggleMenu()
    if (targetSection) {
      setTimeout(() => {
        lenisRef.current?.scrollTo(targetSection)
      }, 500)
    }
  }

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault()
    const targetSection = document.querySelector(targetId)
    if (targetSection) lenisRef.current?.scrollTo(targetSection)
  }

  const handleBackToTop = () => {
    lenisRef.current?.scrollTo(0)
  }

  const handlePlayArtist = (artistId) => {
    const trackIndex = tracks.findIndex(t => t.artist?.id === artistId)
    if (trackIndex >= 0) {
      player.togglePlay(trackIndex)
      const playlistSection = document.querySelector('#playlist')
      if (playlistSection) {
        setTimeout(() => lenisRef.current?.scrollTo(playlistSection), 300)
      }
    }
  }

  const handleGalleryScroll = (direction) => {
    const el = galleryScrollRef.current
    if (!el) return
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768
    const scrollAmount = isMobile ? el.clientWidth : Math.min(500, el.clientWidth * 0.8)
    el.scrollBy({ left: direction === 'right' ? scrollAmount : -scrollAmount, behavior: 'smooth' })
  }

  useEffect(() => {
    const galleryEl = galleryScrollRef.current
    if (!galleryEl) return

    const updateGalleryScrollButtons = () => {
      const leftBtn = document.querySelector('.gallery-scroll-btn.left')
      const rightBtn = document.querySelector('.gallery-scroll-btn.right')
      if (leftBtn) leftBtn.classList.toggle('hidden', galleryEl.scrollLeft <= 10)
      if (rightBtn) rightBtn.classList.toggle('hidden', galleryEl.scrollLeft >= galleryEl.scrollWidth - galleryEl.clientWidth - 10)
    }

    galleryEl.addEventListener('scroll', updateGalleryScrollButtons)
    updateGalleryScrollButtons()
    return () => galleryEl.removeEventListener('scroll', updateGalleryScrollButtons)
  }, [playlistData])

  return (
    <>
      <Loader />

      <Nav
        ref={navRef}
        navDark={navDark}
        isMenuOpen={isMenuOpen}
        toggleMenu={toggleMenu}
        menuBtnRef={menuBtnRef}
        onMenuLinkClick={handleMenuLinkClick}
      />

      <main id="smooth-wrapper">
        <div id="smooth-content">
          <Hero
            playlist={playlistData?.playlist}
            trackCount={playlistData?.artists?.length}
          />

          <Marquee
            genres={playlistData?.genres}
            moods={playlistData?.moods}
          />

          <Movement playlist={playlistData?.playlist} tracks={tracks} />

          <ArtistSpotlight
            artists={playlistData?.artists}
            tracks={tracks}
            onPlayArtist={handlePlayArtist}
          />

          <PlaylistPlayer
            tracks={tracks}
            currentTrack={player.currentTrack}
            currentIndex={player.currentIndex}
            isPlaying={player.isPlaying}
            onTogglePlay={player.togglePlay}
          />

          <HerImpact />

          <ArtworkGallery
            ref={galleryScrollRef}
            tracks={tracks}
            onPlay={player.togglePlay}
            onScrollGallery={handleGalleryScroll}
          />

          <Footer
            onBackToTop={handleBackToTop}
            onSmoothScroll={handleSmoothScroll}
          />
        </div>
      </main>

      <AudioPlayerBar
        currentTrack={player.currentTrack}
        isPlaying={player.isPlaying}
        isLoading={player.isLoading}
        progress={player.progress}
        duration={player.duration}
        volume={player.volume}
        onTogglePlay={player.togglePlay}
        onSeek={player.seek}
        onVolume={player.setVolume}
        onNext={player.next}
        onPrev={player.prev}
        hasNext={player.hasNext}
        hasPrev={player.hasPrev}
      />
    </>
  )
}

export default App
