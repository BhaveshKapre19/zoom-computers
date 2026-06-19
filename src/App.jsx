import { useState } from 'react'
import './App.css'

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'hardware', label: 'Hardware' },
  { id: 'software', label: 'Software' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

const hardwareCategories = [
  ['Desktop Computers', 'Business desktops, assembled PCs and workstations.'],
  ['Laptops', 'Student, business and performance laptops.'],
  ['Monitors', 'Full HD, curved and productivity displays.'],
  ['Printers', 'Ink tank, laser and office printers.'],
  ['Networking', 'Routers, switches, cabling and WiFi systems.'],
  ['Accessories', 'Keyboards, mice, webcams, speakers and bags.'],
  ['Storage', 'SSD, HDD, pen drives and backup drives.'],
  ['Gaming', 'Gaming cabinets, headsets and RGB accessories.'],
  ['CCTV', 'Cameras, DVR, NVR and surveillance kits.'],
  ['UPS', 'Power backup for homes and offices.'],
]

const hardwareProducts = [
  ['Dell OptiPlex Business Desktop', 'Dell', 'Desktop Computers', 'Reliable office PC with Intel processor, SSD storage and Windows support.'],
  ['Lenovo ThinkPad Business Laptop', 'Lenovo', 'Laptops', 'Premium laptop for students, professionals and business teams.'],
  ['HP LaserJet Office Printer', 'HP', 'Printers', 'Fast monochrome printing for daily office use.'],
  ['TP-Link WiFi 6 Router', 'TP-Link', 'Networking', 'High speed dual band router for home and office networks.'],
  ['Hikvision CCTV Camera Kit', 'Hikvision', 'CCTV', 'Security camera package with night vision and mobile monitoring.'],
  ['Samsung 1TB NVMe SSD', 'Samsung', 'Storage', 'Fast storage upgrade for laptops, desktops and workstations.'],
]

const softwareProducts = [
  ['Quick Heal Total Security', 'Antivirus', '1 Year', '1 PC', 999],
  ['Kaspersky Premium', 'Antivirus', '1 Year', '5 Devices', 1499],
  ['Bitdefender Total Security', 'Antivirus', '1 Year', '5 Devices', 1299],
  ['Norton 360 Deluxe', 'Antivirus', '1 Year', '5 Devices', 1799],
  ['Microsoft Office 2021', 'Office Suite', 'Lifetime', '1 PC', 3999],
  ['Windows 11 Professional', 'Operating System', 'Lifetime', '1 PC', 2999],
]

const services = [
  ['Computer Repair', 'Diagnosis, part replacement, cleaning and performance tuning.'],
  ['Laptop Repair', 'Screen, keyboard, battery, hinge and motherboard support.'],
  ['Printer Repair', 'Printer setup, servicing, cartridge guidance and network printing.'],
  ['Networking', 'Structured cabling, routers, switches, WiFi and VPN setup.'],
  ['CCTV Installation', 'Camera planning, installation, DVR/NVR setup and mobile viewing.'],
  ['Data Recovery', 'Recovery support for accidental deletion and storage failure.'],
  ['Virus Removal', 'Malware cleanup, security hardening and antivirus setup.'],
  ['AMC Services', 'Annual maintenance contracts for offices and institutions.'],
  ['Gaming PC Build', 'Custom PC builds for gaming, editing and productivity.'],
]

const faqs = [
  ['Can I buy hardware online?', 'No. Hardware is showcased online only. Please call, WhatsApp or visit the showroom for current price and purchase.'],
  ['Can I buy software online?', 'Yes. Genuine software licenses can be ordered online through the checkout page.'],
  ['Do you provide home service?', 'Yes. Home and office visits are available for selected repairs, networking and CCTV work.'],
  ['Are the images final?', 'No. These are clean placeholder images for demo and can be replaced with real product images later.'],
]

const testimonials = [
  ['Professional team, clear pricing and quick laptop repair.', 'Amit P.'],
  ['They handled our office network and AMC smoothly.', 'Ritika S.'],
  ['Best place for genuine software and computer support.', 'Mohan K.'],
]

const money = (value) => `Rs. ${value.toLocaleString('en-IN')}`

const placeholder = (label, tone = 'blue') => {
  const colors = {
    navy: ['#0f172a', '#1e293b', '#38bdf8'],
    blue: ['#eff6ff', '#2563eb', '#0f172a'],
    cyan: ['#ecfeff', '#06b6d4', '#0f172a'],
    slate: ['#f8fafc', '#64748b', '#0f172a'],
  }[tone]

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 480">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="${colors[0]}"/>
          <stop offset="1" stop-color="#ffffff"/>
        </linearGradient>
      </defs>
      <rect width="720" height="480" rx="28" fill="url(#g)"/>
      <rect x="92" y="86" width="536" height="288" rx="28" fill="#fff" stroke="${colors[1]}" stroke-width="5"/>
      <circle cx="190" cy="180" r="46" fill="${colors[1]}" opacity=".16"/>
      <path d="M120 322l130-100 94 74 68-52 188 78H120z" fill="${colors[1]}" opacity=".18"/>
      <rect x="232" y="386" width="256" height="14" rx="7" fill="${colors[1]}" opacity=".25"/>
      <text x="360" y="430" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="800" fill="${colors[2]}">${label}</text>
    </svg>`

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

function App() {
  const [page, setPage] = useState('home')
  const [selectedSoftware, setSelectedSoftware] = useState(softwareProducts[0])
  const [submitted, setSubmitted] = useState(false)
  const pageTitle = navItems.find((item) => item.id === page)?.label || 'Home'

  const goTo = (nextPage) => {
    setPage(nextPage)
    setSubmitted(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const buySoftware = (product) => {
    setSelectedSoftware(product)
    goTo('checkout')
  }

  const viewSoftware = (product) => {
    setSelectedSoftware(product)
    goTo('software-details')
  }

  let content = <HomePage onNavigate={goTo} onBuy={buySoftware} onView={viewSoftware} />
  if (page === 'hardware') content = <HardwarePage />
  if (page === 'software') content = <SoftwarePage onBuy={buySoftware} onView={viewSoftware} />
  if (page === 'software-details') content = <SoftwareDetails product={selectedSoftware} onBuy={buySoftware} />
  if (page === 'checkout') content = <Checkout product={selectedSoftware} submitted={submitted} onSubmit={() => setSubmitted(true)} />
  if (page === 'services') content = <ServicesPage />
  if (page === 'about') content = <AboutPage />
  if (page === 'contact') content = <ContactPage />

  return (
    <div className="site-shell">
      <header className="nav">
        <button className="brand" type="button" onClick={() => goTo('home')} aria-label="Go home">
          <span className="brand-mark">ZC</span>
          <span>
            <strong>Zoom Computers</strong>
            <small>Sales & Services</small>
          </span>
        </button>
        <nav className="nav-links" aria-label="Main navigation">
          {navItems.map((item) => (
            <button className={page === item.id ? 'active' : ''} type="button" key={item.id} onClick={() => goTo(item.id)}>
              {item.label}
            </button>
          ))}
        </nav>
        <button className="nav-cta" type="button" onClick={() => goTo('contact')}>Call Now</button>
      </header>

      <main>
        {page !== 'home' && <Breadcrumb current={pageTitle} onHome={() => goTo('home')} />}
        {content}
      </main>

      <FloatingActions />
      <Footer onNavigate={goTo} />
    </div>
  )
}

function Breadcrumb({ current, onHome }) {
  return (
    <div className="breadcrumb">
      <button type="button" onClick={onHome}>Home</button>
      <span>/</span>
      <strong>{current}</strong>
    </div>
  )
}

function SectionHeader({ eyebrow, title, text }) {
  return (
    <div className="section-header">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function HomePage({ onNavigate, onBuy, onView }) {
  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">Premium computer retail and IT solutions</span>
          <h1>Computers, Laptops, Genuine Software & Professional IT Services</h1>
          <p>Trusted sales, repair and IT solutions for homes, businesses and educational institutions.</p>
          <div className="hero-actions">
            <button className="btn primary" type="button" onClick={() => onNavigate('hardware')}>Explore Products</button>
            <button className="btn secondary" type="button" onClick={() => onNavigate('contact')}>Contact Us</button>
            <a className="btn ghost" href="tel:+919876543210">Call Now</a>
            <a className="btn whatsapp" href="https://wa.me/919876543210">WhatsApp</a>
          </div>
        </div>
        <div className="hero-visual">
          <img src={placeholder('Premium IT Solutions', 'navy')} alt="Premium office computer setup placeholder" />
          <div className="hero-stat">
            <strong>10+ Years</strong>
            <span>Retail, repair and support</span>
          </div>
        </div>
      </section>

      <WhyChoose />
      <CategoryPreview />

      <section className="section light">
        <SectionHeader eyebrow="Software store" title="Genuine software licenses you can buy online" text="Antivirus, Office and Windows licenses with a simple checkout flow." />
        <div className="grid cards-3">
          {softwareProducts.slice(0, 6).map((item) => (
            <SoftwareCard key={item[0]} product={item} onBuy={onBuy} onView={onView} />
          ))}
        </div>
      </section>

      <ServicesPreview />
      <Testimonials />
      <Faq />
      <Newsletter />
    </>
  )
}

function WhyChoose() {
  const features = [
    ['Original Products', 'Trusted hardware, accessories and genuine software.'],
    ['Expert Technicians', 'Skilled diagnosis, repair and installation support.'],
    ['Affordable Pricing', 'Clear recommendations for every budget.'],
    ['Warranty Support', 'Guidance for service, replacement and warranty claims.'],
    ['Quick Service', 'Fast turnaround for common repairs and installations.'],
    ['Trusted Support', 'Reliable assistance for homes, businesses and institutes.'],
  ]

  return (
    <section className="section">
      <SectionHeader eyebrow="Why choose us" title="A showroom and service partner you can trust" text="Everything is designed around clear advice, professional service and long-term support." />
      <div className="grid cards-3">
        {features.map(([title, text], index) => (
          <article className="feature-card" key={title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function CategoryPreview() {
  return (
    <section className="section light">
      <SectionHeader eyebrow="Hardware showcase" title="Featured hardware categories" text="Hardware is available through showroom visit, phone call or WhatsApp enquiry." />
      <div className="category-grid">
        {hardwareCategories.map(([title, text], index) => (
          <article className="category-card" key={title}>
            <img src={placeholder(title, index % 2 ? 'cyan' : 'blue')} alt={`${title} placeholder`} />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
              <button type="button">Explore Category</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function HardwarePage() {
  return (
    <section className="page-section">
      <PageHero title="Hardware Showcase" text="Browse products available at our showroom. Hardware enquiries happen by visit, call, WhatsApp or quotation request." imageLabel="Store Hardware" />
      <div className="notice-card">Hardware products are not sold online. No cart, checkout or online payment is used for hardware.</div>
      <div className="grid cards-3">
        {hardwareProducts.map((product, index) => (
          <HardwareCard key={product[0]} product={product} tone={index % 2 ? 'cyan' : 'blue'} />
        ))}
      </div>
    </section>
  )
}

function HardwareCard({ product, tone }) {
  const [name, brand, category, description] = product

  return (
    <article className="product-card hardware-card">
      <img src={placeholder(category, tone)} alt={`${name} placeholder`} />
      <div className="card-body">
        <span className="badge success">Available at Store</span>
        <h3>{name}</h3>
        <p>{description}</p>
        <div className="meta-row">
          <span>{brand}</span>
          <span>{category}</span>
        </div>
        <div className="card-actions">
          <a href="tel:+919876543210">Call for Price</a>
          <a href="https://wa.me/919876543210">WhatsApp Enquiry</a>
          <button type="button">Get Quote</button>
          <button type="button">Visit Store</button>
        </div>
      </div>
    </article>
  )
}

function SoftwarePage({ onBuy, onView }) {
  return (
    <section className="page-section">
      <PageHero title="Software Store" text="Buy genuine antivirus, Office and Windows licenses online with a simple checkout." imageLabel="Digital Licenses" />
      <div className="grid cards-3">
        {softwareProducts.map((product) => (
          <SoftwareCard key={product[0]} product={product} onBuy={onBuy} onView={onView} />
        ))}
      </div>
    </section>
  )
}

function SoftwareCard({ product, onBuy, onView }) {
  const [name, type, duration, devices, price] = product

  return (
    <article className="product-card">
      <img src={placeholder(type, 'slate')} alt={`${name} placeholder`} />
      <div className="card-body">
        <span className="badge">{type}</span>
        <h3>{name}</h3>
        <div className="software-specs">
          <span>Validity: {duration}</span>
          <span>Devices: {devices}</span>
        </div>
        <strong className="price">{money(price)}</strong>
        <div className="card-actions two">
          <button type="button" onClick={() => onView(product)}>View Details</button>
          <button className="buy" type="button" onClick={() => onBuy(product)}>Buy Now</button>
        </div>
      </div>
    </article>
  )
}

function SoftwareDetails({ product, onBuy }) {
  const [name, type, duration, devices, price] = product
  const related = softwareProducts.filter((item) => item[0] !== name).slice(0, 3)

  return (
    <section className="page-section">
      <div className="details-layout">
        <div className="details-image">
          <img src={placeholder(name, 'blue')} alt={`${name} placeholder`} />
        </div>
        <div className="details-copy">
          <span className="badge">{type}</span>
          <h1>{name}</h1>
          <p>Genuine license with support for activation guidance, installation assistance and basic troubleshooting.</p>
          <dl className="details-list">
            <div><dt>License Type</dt><dd>{type}</dd></div>
            <div><dt>Validity</dt><dd>{duration}</dd></div>
            <div><dt>Supported Devices</dt><dd>{devices}</dd></div>
            <div><dt>Price</dt><dd>{money(price)}</dd></div>
          </dl>
          <ul className="check-list">
            <li>Instant order acknowledgement</li>
            <li>Genuine software license</li>
            <li>Activation and installation guidance</li>
            <li>Windows compatible system requirements</li>
          </ul>
          <button className="btn primary" type="button" onClick={() => onBuy(product)}>Buy Now</button>
        </div>
      </div>
      <SectionHeader eyebrow="Related products" title="More software options" />
      <div className="grid cards-3 compact">
        {related.map((item) => <SoftwareMini key={item[0]} product={item} onBuy={onBuy} />)}
      </div>
    </section>
  )
}

function SoftwareMini({ product, onBuy }) {
  return (
    <article className="mini-card">
      <span>{product[1]}</span>
      <h3>{product[0]}</h3>
      <strong>{money(product[4])}</strong>
      <button type="button" onClick={() => onBuy(product)}>Buy Now</button>
    </article>
  )
}

function Checkout({ product, submitted, onSubmit }) {
  const [name, type, duration, devices, price] = product

  if (submitted) {
    return (
      <section className="page-section success-page">
        <div className="success-card">
          <span>Order Submitted</span>
          <h1>Thank you for your order.</h1>
          <p>Your software order for {name} has been received. The team will verify payment and share license details.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="page-section">
      <PageTitle eyebrow="Checkout" title="Secure software checkout" text="Checkout is only for digital software products." />
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={(event) => { event.preventDefault(); onSubmit() }}>
          <h2>Customer Details</h2>
          <div className="form-grid">
            <input required placeholder="Full Name" />
            <input required type="email" placeholder="Email Address" />
            <input required placeholder="Phone Number" />
            <input placeholder="City" />
          </div>
          <textarea placeholder="Billing Address" rows="4" />
          <h2>UPI / QR Payment</h2>
          <div className="payment-box">
            <div className="qr-box">QR</div>
            <div>
              <p>UPI ID</p>
              <strong>zoomcomputers@upi</strong>
              <span>Amount: {money(price)}</span>
            </div>
          </div>
          <input required placeholder="Transaction ID / UTR Number" />
          <label className="upload-box">
            Upload payment screenshot
            <input type="file" />
          </label>
          <button className="btn primary full" type="submit">Submit Order</button>
        </form>
        <aside className="summary-card">
          <img src={placeholder(type, 'slate')} alt={`${name} placeholder`} />
          <h3>{name}</h3>
          <p>{duration} | {devices}</p>
          <div>
            <span>Total</span>
            <strong>{money(price)}</strong>
          </div>
        </aside>
      </div>
    </section>
  )
}

function ServicesPage() {
  return (
    <section className="page-section">
      <PageHero title="Professional IT Services" text="Repair, installation, support and maintenance for homes, offices and institutions." imageLabel="IT Services" />
      <div className="grid cards-3">
        {services.map(([title, text], index) => (
          <article className="service-card" key={title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{text}</p>
            <button type="button">Learn More</button>
          </article>
        ))}
      </div>
    </section>
  )
}

function AboutPage() {
  return (
    <section className="page-section">
      <PageHero title="About Zoom Computers" text="A trusted computer retail and IT support partner serving individuals, businesses and educational institutions." imageLabel="Our Story" />
      <div className="story-grid">
        {[
          ['Mission', 'To make dependable technology products and support accessible with honest advice.'],
          ['Vision', 'To become the most trusted local destination for computers, software and IT services.'],
          ['Experience', '10+ years of retail, repair, installation and service knowledge.'],
          ['Future Goals', 'Expand online software sales while keeping hardware advice personal and showroom-led.'],
        ].map(([title, text]) => (
          <article className="feature-card" key={title}><h3>{title}</h3><p>{text}</p></article>
        ))}
      </div>
      <div className="timeline">
        <div><strong>2010</strong><span>Started computer sales and repair.</span></div>
        <div><strong>2016</strong><span>Expanded networking, CCTV and AMC support.</span></div>
        <div><strong>2026</strong><span>Modern online presence for software and enquiries.</span></div>
      </div>
    </section>
  )
}

function ContactPage() {
  return (
    <section className="page-section">
      <PageTitle eyebrow="Contact" title="Visit, call or message Zoom Computers" text="Use the form for enquiries, quotations and service requests." />
      <div className="contact-layout">
        <div className="map-placeholder">Google Maps Placeholder</div>
        <div className="contact-info">
          <h2>Business Details</h2>
          <p><strong>Address:</strong> 123 Tech Park, Main Street, City Name</p>
          <p><strong>Phone:</strong> +91 98765 43210</p>
          <p><strong>WhatsApp:</strong> +91 98765 43210</p>
          <p><strong>Email:</strong> info@zoomcomputers.com</p>
          <p><strong>Hours:</strong> Mon - Sat, 10:00 AM - 8:00 PM</p>
          <form className="contact-form">
            <input placeholder="Name" />
            <input placeholder="Phone" />
            <textarea rows="4" placeholder="Message" />
            <button className="btn primary" type="button">Send Enquiry</button>
          </form>
        </div>
      </div>
    </section>
  )
}

function PageHero({ title, text, imageLabel }) {
  return (
    <div className="page-hero">
      <div>
        <span className="eyebrow">Zoom Computers</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      <img src={placeholder(imageLabel, 'navy')} alt={`${imageLabel} placeholder`} />
    </div>
  )
}

function PageTitle({ eyebrow, title, text }) {
  return (
    <div className="page-title">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
  )
}

function ServicesPreview() {
  return (
    <section className="section">
      <SectionHeader eyebrow="Services" title="Service support for every setup" text="Repair, installation and support services for homes, offices and institutes." />
      <div className="grid cards-4">
        {services.slice(0, 8).map(([title, text]) => (
          <article className="service-card small" key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="section light">
      <SectionHeader eyebrow="Testimonials" title="Customers trust our advice and support" />
      <div className="grid cards-3">
        {testimonials.map(([text, name]) => (
          <article className="testimonial" key={name}>
            <p>{text}</p>
            <strong>{name}</strong>
          </article>
        ))}
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="section">
      <SectionHeader eyebrow="FAQ" title="Clear rules for hardware and software" />
      <div className="faq-list">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Newsletter() {
  return (
    <section className="newsletter">
      <div>
        <span className="eyebrow">Newsletter</span>
        <h2>Get offers and service updates</h2>
      </div>
      <form>
        <input placeholder="Email address" />
        <button type="button">Subscribe</button>
      </form>
    </section>
  )
}

function FloatingActions() {
  return (
    <div className="floating-actions">
      <a href="tel:+919876543210">Call</a>
      <a href="https://wa.me/919876543210">WhatsApp</a>
    </div>
  )
}

function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div>
        <div className="brand footer-brand">
          <span className="brand-mark">ZC</span>
          <span>
            <strong>Zoom Computers Sales & Services</strong>
            <small>Your Trusted Partner for Computers, Laptops, Software & IT Solutions</small>
          </span>
        </div>
        <p>Premium demo website with replaceable placeholder imagery for client approval.</p>
      </div>
      <div>
        <h3>Quick Links</h3>
        {navItems.map((item) => (
          <button key={item.id} type="button" onClick={() => onNavigate(item.id)}>{item.label}</button>
        ))}
      </div>
      <div>
        <h3>Contact</h3>
        <p>+91 98765 43210</p>
        <p>info@zoomcomputers.com</p>
        <p>Mon - Sat, 10:00 AM - 8:00 PM</p>
      </div>
    </footer>
  )
}

export default App
