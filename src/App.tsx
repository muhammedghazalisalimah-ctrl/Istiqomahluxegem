import { useState } from 'react'
import './App.css'

const pieces = [
  {
    name: 'The Solstice Ring',
    type: 'Rings',
    detail: '14k gold · champagne stone',
    image:
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Everyday Heirlooms',
    type: 'Earrings',
    detail: 'Hand-finished · made to keep',
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'The Keepsake Chain',
    type: 'Necklaces',
    detail: '18k gold vermeil · 45cm',
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'The Luminous Bracelet',
    type: 'Bracelets',
    detail: 'Gold-tone setting · delicate sparkle',
    image:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'The Solis Hoops',
    type: 'Earrings',
    detail: 'Sculptural gold · everyday ease',
    image:
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85',
  },
]

function App() {
  const [activeFilter, setActiveFilter] = useState('All pieces')
  const [menuOpen, setMenuOpen] = useState(false)
  const filters = ['All pieces', 'Rings', 'Earrings', 'Necklaces', 'Bracelets']
  const visiblePieces =
    activeFilter === 'All pieces'
      ? pieces
      : pieces.filter((piece) => piece.type === activeFilter)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="announcement">Complimentary gift wrapping on every order</div>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Istiqomah Luxe Gem home">
          <span className="brand-mark" aria-hidden="true">I</span>
          <span className="brand-name">ISTIQOMAH <b>LUXE GEM</b></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#gallery" onClick={closeMenu}>Gallery</a>
        </nav>
        <a className="header-cta" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span /> MADE FOR YOUR MOMENTS</p>
            <h1>Keep what<br />moves <em>you.</em></h1>
            <p className="hero-description">Jewellery with meaning, made to be part of your story. Thoughtful pieces, chosen to feel like they were always yours.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#gallery">Explore the collection <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#about">Our story <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-note"><span className="note-line" /> CONSIDERED BY HAND. TREASURED FOR YEARS.</div>
          </div>
          <div className="hero-image-wrap">
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1400&q=85"
              alt="Pearl necklace displayed in an open presentation box"
            />
            <div className="image-caption"><span>01 / 04</span><span>THE EVERYDAY HEIRLOOM EDIT</span></div>
            <div className="hero-seal"><span>MADE<br />TO MEAN<br />SOMETHING</span><i aria-hidden="true">✳</i></div>
          </div>
        </section>

        <section className="value-strip" aria-label="Our values">
          <span>THOUGHTFULLY SOURCED</span><i aria-hidden="true">✳</i>
          <span>MADE TO BE WORN</span><i aria-hidden="true">✳</i>
          <span>YOURS, FOR YEARS</span><i aria-hidden="true">✳</i>
          <span>GIFTED WITH MEANING</span>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="about-image-frame">
            <img
              src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=85"
              alt="Close-up of carefully crafted gold jewellery"
              loading="lazy"
            />
            <div className="image-index">A LITTLE MORE PERSONAL <span>✳</span></div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">A NOTE FROM US</p>
            <h2>Some things just<br />feel <em>like you.</em></h2>
            <p>At Istiqomah Luxe Gem, we believe the best jewellery does more than shine. It carries a memory, marks a beginning, or simply makes an ordinary day feel your own.</p>
            <p>We bring together pieces with a sense of intention: considered details, enduring materials, and a quiet kind of beauty that never needs an occasion.</p>
            <a className="text-link dark-link" href="#services">A little about what we do <span aria-hidden="true">↗</span></a>
            <div className="signature">With care, <span>Istiqomah</span></div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="services-heading">
            <div><p className="eyebrow">THE ISTIQOMAH EXPERIENCE</p><h2>Made meaningful.<br /><em>Made yours.</em></h2></div>
            <p>From the first little browse to the moment it becomes a keepsake, we're here to make it feel special.</p>
          </div>
          <div className="service-list">
            <article className="service-item"><span className="service-number">01</span><div><h3>Curated pieces</h3><p>Thoughtful finds chosen for their craftsmanship, character, and the way they make you feel.</p></div><span className="service-symbol" aria-hidden="true">✳</span></article>
            <article className="service-item"><span className="service-number">02</span><div><h3>Personal gifting</h3><p>A little help finding just the right something for birthdays, milestones, and all the in-betweens.</p></div><span className="service-symbol" aria-hidden="true">✳</span></article>
            <article className="service-item"><span className="service-number">03</span><div><h3>Gift-ready details</h3><p>Every order is wrapped with care, ready to make someone feel wonderfully remembered.</p></div><span className="service-symbol" aria-hidden="true">✳</span></article>
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="gallery-heading">
            <div><p className="eyebrow">A FEW FAVOURITES</p><h2>Little things,<br /><em>lasting feelings.</em></h2></div>
            <p>Find the piece that feels like it has been waiting for you.</p>
          </div>
          <div className="gallery-filters" aria-label="Filter jewellery by type">
            {filters.map((filter) => (
              <button
                className={activeFilter === filter ? 'filter-button active' : 'filter-button'}
                type="button"
                key={filter}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="product-grid">
            {visiblePieces.map((piece, index) => (
              <article className="product-card" key={piece.name}>
                <div className="product-image-wrap">
                  <img src={piece.image} alt={piece.name} loading="lazy" />
                  <span className="product-index">0{index + 1}</span>
                </div>
                <div className="product-info"><div><h3>{piece.name}</h3><p>{piece.detail}</p></div><span className="product-arrow" aria-hidden="true">↗</span></div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-orbit" aria-hidden="true">✳</div>
          <p className="eyebrow">A GOOD PLACE TO BEGIN</p>
          <h2>Looking for<br />something <em>special?</em></h2>
          <p>Tell us who you're celebrating. We'll help you find a piece that says it just right.</p>
          <a className="button button-light" href="https://wa.me/2347030678493" target="_blank" rel="noreferrer">Chat with us on WhatsApp <span aria-hidden="true">↗</span></a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark" aria-hidden="true">I</span><span className="brand-name">ISTIQOMAH <b>LUXE GEM</b></span></a>
        <span className="footer-note">A little meaning goes a long way.</span>
        <a className="footer-top" href="#home">BACK TO TOP ↑</a>
        <span className="copyright">© {new Date().getFullYear()} ISTIQOMAH LUXE GEM</span>
      </footer>
    </div>
  )
}

export default App
