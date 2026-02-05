import type { Metadata } from 'next'
import './imperial-landing.css'
import { ImperialClientScripts } from './imperial-client'

export const metadata: Metadata = {
  title: 'Imperial College London Application Support | GoStudy International',
  description: 'Expert guidance for Jakarta students applying to Imperial College London. Affordable UK study abroad consultation, application support & scholarship guidance.',
  openGraph: {
    title: 'Study at Imperial College London | GoStudy International',
    description: 'Get expert guidance for your Imperial College London application. Jakarta-based consultation for Indonesian students.',
    url: 'https://www.gostudy-int.com/uk/imperial-college-london',
    type: 'website',
    locale: 'en_ID',
  },
}

export default function ImperialLandingPage() {
  return (
    <>
      <ImperialClientScripts />
      {/* Schema Markup - Organization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "GoStudy International",
            "alternateName": "Aspectama",
            "url": "https://www.gostudy-int.com",
            "logo": "https://www.gostudy-int.com/logo.png",
            "description": "Expert study abroad consultation for UK & Ireland universities, serving Indonesian students since 2021.",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Jakarta",
              "addressCountry": "ID"
            },
            "founder": {
              "@type": "Person",
              "name": "Gianti Atmojo"
            }
          })
        }}
      />

      {/* Schema Markup - FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What are the requirements to apply to Imperial College London?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Requirements include: Strong academic record (minimum 3.3 GPA for undergrad, 3.5+ for postgrad), IELTS 6.5-7.0 (varies by program), strong personal statement, academic references, and relevant work/research experience for postgraduate programs."
                }
              },
              {
                "@type": "Question",
                "name": "What IELTS score do I need for Imperial College London?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Most programs require IELTS overall 6.5-7.0, with no band below 6.0. Some competitive programs like Medicine or Business may require 7.0-7.5. We can help you confirm your program's specific requirements."
                }
              },
              {
                "@type": "Question",
                "name": "How long does the application process take?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "The full process typically takes 6-9 months: 1-2 months for test prep and document preparation, 1-2 months for applications, 4-8 weeks for university decisions, and 2-3 months for visa processing. Starting early gives you the best chances."
                }
              },
              {
                "@type": "Question",
                "name": "What scholarships are available for Imperial College London?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Imperial offers various scholarships including President's Scholarships, Faculty scholarships, and country-specific awards. External options include Chevening, LPDP, and private foundations. We help identify suitable scholarships and strengthen your applications."
                }
              },
              {
                "@type": "Question",
                "name": "Is there a fee for consultation with GoStudy?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "We offer a FREE 15-minute initial consultation to understand your goals. Our full consultation packages are transparently priced and tailored to your needs, covering everything from university selection to visa support."
                }
              },
              {
                "@type": "Question",
                "name": "What's the difference between studying in UK vs Ireland?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "UK programs (including Imperial) are typically 1 year for Masters, highly research-focused, and globally prestigious. Ireland offers a more affordable cost of living, 2-year post-study work visa, and strong industry connections. We specialize in both destinations."
                }
              },
              {
                "@type": "Question",
                "name": "How do I get started with GoStudy?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Simply reach out via WhatsApp or book a free 15-minute consultation. We'll assess your profile, discuss your goals, and create a personalized roadmap. No obligation, just honest guidance from our founder-led team."
                }
              },
              {
                "@type": "Question",
                "name": "When should I apply for September intake?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Applications typically open in September-October for the following year's September intake. We recommend starting preparation 12 months in advance, with applications submitted by January-March for the best chances of acceptance and scholarship consideration."
                }
              }
            ]
          })
        }}
      />

      {/* Announcement Bar */}
      <div className="announcement-bar">
        Free 15-minute consultation for Imperial College London applications — No obligation, just honest guidance
        <a href="#contact">Book Now →</a>
      </div>

      {/* Header / Navigation */}
      <header className="header" id="header">
        <div className="nav-container">
          <a href="/" className="logo">
            GoStudy<span>International</span>
          </a>
          
          <nav>
            <ul className="nav-links" id="navLinks">
              <li><a href="#benefits">Benefits</a></li>
              <li><a href="#requirements">Requirements</a></li>
              <li><a href="#fees">Fees</a></li>
              <li><a href="#scholarships">Scholarships</a></li>
              <li><a href="#timeline">Timeline</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li>
                <a 
                  href="https://wa.me/62XXXXXXXXXXX?text=Hi%2C%20I%20want%20to%20learn%20more%20about%20applying%20to%20Imperial%20College%20London" 
                  className="btn btn-whatsapp nav-cta"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </nav>
          
          <button className="mobile-menu-toggle" id="mobileMenuToggle" aria-label="Toggle mobile menu">
            ☰
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Study at Imperial College London with Expert Guidance from GoStudy International</h1>
          
          <p className="hero-subheadline">
            Based in Jakarta, we provide affordable, end-to-end support for Indonesian students applying to Imperial College London. From university selection to visa prep, our founder-led team is with you every step of the way.
          </p>
          
          <div className="btn-group">
            <a 
              href="https://wa.me/62XXXXXXXXXXX?text=Hi%2C%20I%20want%20to%20learn%20more%20about%20applying%20to%20Imperial%20College%20London" 
              className="btn btn-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
              <span className="btn-microcopy">Fast response within hours</span>
            </a>
            <a href="#contact" className="btn btn-accent">
              Get Free 15-Min Consultation
              <span className="btn-microcopy">No obligation</span>
            </a>
          </div>
          
          <div className="trust-badges">
            <div className="trust-badge">UK & Ireland Focus</div>
            <div className="trust-badge">Student-first Guidance</div>
            <div className="trust-badge">Transparent Process</div>
          </div>
        </div>
      </section>

      {/* Social Proof Strip */}
      <section className="social-proof">
        <div className="container">
          <div className="social-proof-header">
            Trusted by Indonesian Students
          </div>
          
          <div className="testimonial-cards">
            <div className="testimonial-card">
              <p className="testimonial-text">
                "GoStudy helped me navigate the complex Imperial application process. Their guidance on my personal statement and timeline management was invaluable. I got my offer!"
              </p>
              <div className="testimonial-author">Sarah M.</div>
              <div className="testimonial-meta">MSc Computing, Imperial College London</div>
            </div>
            
            <div className="testimonial-card">
              <p className="testimonial-text">
                "The team's expertise in UK universities is exceptional. They helped me identify the right program at Imperial and prepare all documents efficiently. Highly recommend!"
              </p>
              <div className="testimonial-author">Reza P.</div>
              <div className="testimonial-meta">MEng Electrical Engineering, accepted with scholarship</div>
            </div>
            
            <div className="testimonial-card">
              <p className="testimonial-text">
                "As a working professional, I needed flexible support. GoStudy's transparent process and founder-led approach gave me confidence throughout my application journey."
              </p>
              <div className="testimonial-author">Dian L.</div>
              <div className="testimonial-meta">MBA applicant, currently preparing documents</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Imperial College London (Benefits) */}
      <section className="section" id="benefits">
        <div className="container">
          <div className="section-header">
            <h2>Why Imperial College London?</h2>
            <p>One of the world's most prestigious science and technology universities, consistently ranked in the top 10 globally.</p>
          </div>
          
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">🎓</div>
              <h3>World-Class Reputation</h3>
              <p>Ranked #2 in UK, top 10 globally. Imperial's degree opens doors to top employers and research institutions worldwide.</p>
            </div>
            
            <div className="benefit-card">
              <div className="benefit-icon">🔬</div>
              <h3>Research Excellence</h3>
              <p>Access cutting-edge facilities and work alongside Nobel laureates. Imperial leads in science, engineering, medicine, and business.</p>
            </div>
            
            <div className="benefit-card">
              <div className="benefit-icon">🌍</div>
              <h3>London Location</h3>
              <p>Study in one of the world's most vibrant cities. Unmatched networking opportunities with industry leaders and startups.</p>
            </div>
            
            <div className="benefit-card">
              <div className="benefit-icon">💼</div>
              <h3>Career Prospects</h3>
              <p>95%+ employment rate within 6 months. Imperial graduates are highly sought after by global employers.</p>
            </div>
            
            <div className="benefit-card">
              <div className="benefit-icon">🤝</div>
              <h3>Industry Connections</h3>
              <p>Strong ties with tech giants, finance firms, and healthcare leaders. Internship and placement opportunities built into programs.</p>
            </div>
            
            <div className="benefit-card">
              <div className="benefit-icon">🏆</div>
              <h3>Innovation Hub</h3>
              <p>Imperial ranks #1 in UK for research impact. Join a community of entrepreneurs, inventors, and changemakers.</p>
            </div>
          </div>
          
          <div className="who-this-for">
            <h3>Who This Is For</h3>
            <ul>
              <li><strong>Undergraduate applicants:</strong> High-achieving A-Level or IB students with strong STEM background</li>
              <li><strong>Master's applicants:</strong> S1 graduates seeking advanced specialization in engineering, science, or business</li>
              <li><strong>Gap year students:</strong> Planning strategically for competitive admissions</li>
              <li><strong>Transfer students:</strong> Considering UK system after starting elsewhere</li>
              <li><strong>Working professionals:</strong> Pursuing part-time or executive programs</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Requirements Overview */}
      <section className="section section-alt" id="requirements">
        <div className="container-narrow">
          <div className="section-header">
            <h2>Imperial College London Requirements</h2>
            <p>Understanding entry requirements is your first step. Here's what you need to prepare for a competitive application.</p>
          </div>
          
          <div className="requirements-table">
            <div className="requirement-row">
              <div className="requirement-label">Academic Requirements</div>
              <div className="requirement-content">
                <ul>
                  <li><strong>Undergraduate:</strong> A-Levels A*A*A or IB 38-40 points (STEM subjects required)</li>
                  <li><strong>Postgraduate:</strong> First-class or upper second-class honours degree (UK system) or equivalent GPA 3.3-3.7+</li>
                  <li><strong>Indonesian degrees:</strong> Minimum GPA 3.5/4.0 from reputable universities</li>
                </ul>
              </div>
            </div>
            
            <div className="requirement-row">
              <div className="requirement-label">English Language</div>
              <div className="requirement-content">
                <ul>
                  <li><strong>IELTS:</strong> Overall 6.5-7.0 (no band below 6.0) — varies by program</li>
                  <li><strong>TOEFL iBT:</strong> 92-100 (minimum 20 per section)</li>
                  <li><strong>Alternative:</strong> Some programs accept Duolingo or PTE Academic</li>
                  <li>Note: Medicine and Business programs typically require higher scores (7.0-7.5)</li>
                </ul>
              </div>
            </div>
            
            <div className="requirement-row">
              <div className="requirement-label">Documents Needed</div>
              <div className="requirement-content">
                <ul>
                  <li>Academic transcripts (certified translation if in Bahasa Indonesia)</li>
                  <li>Personal statement (max 4,000 characters for undergrad, 500-1,000 words for postgrad)</li>
                  <li>2 academic references (from teachers or professors)</li>
                  <li>CV/Resume (for postgraduate programs)</li>
                  <li>Portfolio or research proposal (for specific programs)</li>
                  <li>Passport copy</li>
                </ul>
              </div>
            </div>
            
            <div className="requirement-row">
              <div className="requirement-label">Additional Requirements</div>
              <div className="requirement-content">
                <ul>
                  <li><strong>GMAT/GRE:</strong> Required for some MBA and business programs (GMAT 600+ recommended)</li>
                  <li><strong>Work experience:</strong> Preferred or required for MBA and certain Master's programs</li>
                  <li><strong>Interview:</strong> Shortlisted candidates may be invited (prepare well!)</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="cta-block">
            <h3>Not sure if you qualify?</h3>
            <p>Send us your academic profile on WhatsApp for a quick eligibility check—no charge, no obligation.</p>
            <a 
              href="https://wa.me/62XXXXXXXXXXX?text=Hi%2C%20I%27d%20like%20a%20quick%20eligibility%20check%20for%20Imperial%20College%20London" 
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Check My Eligibility
            </a>
            <span className="btn-microcopy">We'll respond within 24 hours</span>
          </div>
        </div>
      </section>

      {/* Fees & Budget Planning */}
      <section className="section" id="fees">
        <div className="container">
          <div className="section-header">
            <h2>Fees & Budget Planning for Imperial College London</h2>
            <p>Understanding costs is crucial for planning. Here's a realistic breakdown to help you prepare financially.</p>
          </div>
          
          <div className="fees-overview">
            <div className="fee-block">
              <h3>Tuition Fees (2024/25 estimates)</h3>
              <ul>
                <li><strong>Undergraduate:</strong> £37,000 - £40,000 per year (STEM programs)</li>
                <li><strong>Master's programs:</strong> £35,000 - £42,000 (1 year)</li>
                <li><strong>MBA:</strong> £59,000 - £61,000 (1 year full-time)</li>
                <li><strong>Medicine:</strong> £49,000 - £52,000 per year</li>
              </ul>
              <p className="fee-note"><em>Note: Fees vary by program. Always confirm on Imperial's official website.</em></p>
            </div>
            
            <div className="fee-block">
              <h3>Living Costs in London (monthly estimates)</h3>
              <ul>
                <li><strong>Accommodation:</strong> £800 - £1,500 (shared flat or student halls)</li>
                <li><strong>Food & groceries:</strong> £300 - £500</li>
                <li><strong>Transportation:</strong> £80 - £150 (student Oyster card)</li>
                <li><strong>Utilities & phone:</strong> £50 - £100</li>
                <li><strong>Personal expenses:</strong> £100 - £200</li>
              </ul>
              <p className="fee-note"><strong>Annual living costs:</strong> Approximately £15,000 - £20,000</p>
            </div>
          </div>
          
          <h3 style={{textAlign: 'center', marginTop: 'var(--spacing-lg)', marginBottom: 'var(--spacing-md)'}}>Budget Tiers: Plan Your Finances</h3>
          
          <div className="budget-tiers">
            <div className="tier-card">
              <div className="tier-header tier-essential">
                <h4>Essential</h4>
                <div className="tier-price">£50,000 - £60,000/year</div>
              </div>
              <ul>
                <li>Tuition: £35,000 - £40,000</li>
                <li>Shared accommodation (zone 3-4)</li>
                <li>Cook most meals at home</li>
                <li>Public transport</li>
                <li>Minimal entertainment budget</li>
              </ul>
              <p className="tier-note">Tight but manageable with discipline</p>
            </div>
            
            <div className="tier-card tier-featured">
              <div className="tier-header tier-balanced">
                <h4>Balanced</h4>
                <div className="tier-price">£55,000 - £65,000/year</div>
              </div>
              <ul>
                <li>Tuition: £35,000 - £42,000</li>
                <li>Comfortable shared accommodation (zone 2-3)</li>
                <li>Mix of cooking and eating out</li>
                <li>Travel & social activities</li>
                <li>Buffer for unexpected expenses</li>
              </ul>
              <p className="tier-note">Recommended for most students</p>
            </div>
            
            <div className="tier-card">
              <div className="tier-header tier-comfortable">
                <h4>Comfortable</h4>
                <div className="tier-price">£65,000 - £75,000/year</div>
              </div>
              <ul>
                <li>Tuition: £35,000 - £42,000</li>
                <li>Private accommodation or studio (zone 1-2)</li>
                <li>Flexible dining options</li>
                <li>Travel within UK/Europe</li>
                <li>Savings for post-graduation</li>
              </ul>
              <p className="tier-note">Stress-free student experience</p>
            </div>
          </div>
          
          <div className="budget-disclaimer">
            <p><strong>Important:</strong> These are estimates based on typical student expenses. Actual costs depend on lifestyle, accommodation choices, and program-specific fees (lab fees, field trips, etc.). We recommend budgeting conservatively and having an emergency fund. GoStudy can help you plan realistically based on your circumstances.</p>
          </div>
        </div>
      </section>

      {/* Scholarship Guidance */}
      <section className="section section-alt" id="scholarships">
        <div className="container">
          <div className="section-header">
            <h2>Scholarship Opportunities & How We Help</h2>
            <p>Reduce your financial burden with scholarships. Imperial and external funders offer various awards—we help you identify the best fit and strengthen your application.</p>
          </div>
          
          <div className="scholarship-types">
            <div className="scholarship-card">
              <h3>Imperial College Scholarships</h3>
              <ul>
                <li><strong>President's Undergraduate Scholarships:</strong> Full tuition + stipend for exceptional students</li>
                <li><strong>Faculty Scholarships:</strong> Merit-based awards (£5,000 - full tuition)</li>
                <li><strong>Departmental Awards:</strong> Specific to engineering, medicine, business, etc.</li>
                <li><strong>Alumni Scholarships:</strong> For students from specific regions</li>
              </ul>
            </div>
            
            <div className="scholarship-card">
              <h3>External Scholarships for Indonesian Students</h3>
              <ul>
                <li><strong>Chevening Scholarships:</strong> Full-funded Master's (UK government)</li>
                <li><strong>LPDP (Lembaga Pengelola Dana Pendidikan):</strong> Indonesian government funding</li>
                <li><strong>British Council GREAT Scholarships:</strong> £10,000 awards</li>
                <li><strong>Private Foundations:</strong> Tanoto, Sampoerna, and others</li>
                <li><strong>Corporate Sponsorships:</strong> Company-funded programs (we have connections)</li>
              </ul>
            </div>
          </div>
          
          <div className="scholarship-process">
            <h3>How GoStudy Helps You Win Scholarships</h3>
            <div className="process-steps">
              <div className="process-step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h4>Eligibility Assessment</h4>
                  <p>We analyze your academic profile, achievements, and circumstances to identify scholarships you're most likely to win.</p>
                </div>
              </div>
              
              <div className="process-step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4>Application Strategy</h4>
                  <p>Scholarship applications have unique requirements. We craft a targeted strategy highlighting your strengths.</p>
                </div>
              </div>
              
              <div className="process-step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h4>Essay & Document Refinement</h4>
                  <p>Your personal statement for scholarships needs different emphasis. We review and strengthen your narrative.</p>
                </div>
              </div>
              
              <div className="process-step">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h4>Interview Preparation</h4>
                  <p>Shortlisted for interview? We conduct mock interviews and provide feedback to boost your confidence.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="scholarship-checklist">
            <h3>Scholarship Readiness Checklist</h3>
            <p>Strengthen your scholarship applications with these essentials:</p>
            <ul className="checklist">
              <li>✓ Strong academic record (GPA 3.5+)</li>
              <li>✓ Leadership experience (student organizations, community projects)</li>
              <li>✓ Clear career goals and impact vision</li>
              <li>✓ Relevant work or volunteer experience</li>
              <li>✓ Compelling personal story (resilience, overcoming challenges)</li>
              <li>✓ Strong references from professors or employers</li>
              <li>✓ Research publications or academic awards (bonus)</li>
              <li>✓ Community engagement or social impact initiatives</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Intake Timeline (3–12 month roadmap) */}
      <section className="section" id="timeline">
        <div className="container">
          <div className="section-header">
            <h2>Application Timeline: Your 12-Month Roadmap</h2>
            <p>Strategic planning is key to a successful application. Here's a month-by-month guide to applying for September 2025 intake.</p>
          </div>
          
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker">Month 1-2</div>
              <div className="timeline-content">
                <h3>Research & Self-Assessment</h3>
                <ul>
                  <li>Research Imperial programs that match your goals</li>
                  <li>Assess your academic profile and eligibility</li>
                  <li>Understand tuition, living costs, and scholarship options</li>
                  <li>Connect with GoStudy for free initial consultation</li>
                </ul>
                <div className="timeline-period">September - October (for next year's intake)</div>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-marker">Month 3-5</div>
              <div className="timeline-content">
                <h3>Test Preparation & Document Gathering</h3>
                <ul>
                  <li>Take IELTS/TOEFL (book test 2-3 months in advance)</li>
                  <li>Prepare for GMAT/GRE if required</li>
                  <li>Request academic transcripts and certified translations</li>
                  <li>Identify and approach referees for recommendation letters</li>
                  <li>Start drafting personal statement and CV</li>
                </ul>
                <div className="timeline-period">November - January</div>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-marker">Month 6-7</div>
              <div className="timeline-content">
                <h3>Application Preparation</h3>
                <ul>
                  <li>Finalize personal statement with GoStudy's feedback</li>
                  <li>Complete all supporting documents</li>
                  <li>Prepare portfolio or research proposal if required</li>
                  <li>Apply for scholarships with early deadlines (Chevening, etc.)</li>
                </ul>
                <div className="timeline-period">February - March</div>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-marker">Month 8-9</div>
              <div className="timeline-content">
                <h3>Submit Applications</h3>
                <ul>
                  <li>Submit Imperial application through UCAS (undergrad) or direct (postgrad)</li>
                  <li>Submit scholarship applications</li>
                  <li>Pay application fees</li>
                  <li>Track submission confirmations</li>
                </ul>
                <div className="timeline-period">January - March (ideal window)</div>
                <p className="timeline-note"><strong>Note:</strong> Some programs have earlier deadlines (October-January). Always check specific program deadlines.</p>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-marker">Month 10-11</div>
              <div className="timeline-content">
                <h3>Await Decisions & Interviews</h3>
                <ul>
                  <li>Respond promptly to any university requests for additional info</li>
                  <li>Prepare for interviews if shortlisted (we offer mock interview practice)</li>
                  <li>Receive offers (typically 4-8 weeks after application)</li>
                  <li>Compare offers and scholarship outcomes</li>
                  <li>Accept your firm choice</li>
                </ul>
                <div className="timeline-period">April - May</div>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-marker">Month 12+</div>
              <div className="timeline-content">
                <h3>Visa Preparation & Pre-Departure</h3>
                <ul>
                  <li>Apply for UK Student Visa (Tier 4) — allow 2-3 months</li>
                  <li>Arrange accommodation (on-campus or private)</li>
                  <li>Book flights and plan arrival</li>
                  <li>Attend GoStudy's pre-departure briefing</li>
                  <li>Open UK bank account (can be done upon arrival)</li>
                  <li>Pack and prepare for your journey!</li>
                </ul>
                <div className="timeline-period">June - August</div>
              </div>
            </div>
          </div>
          
          <div className="timeline-cta">
            <p><strong>Starting late or have a different timeline?</strong> Don't worry. We can create a personalized roadmap based on your situation. Contact us to discuss your options.</p>
            <a href="https://wa.me/62XXXXXXXXXXX?text=I%27d%20like%20help%20planning%20my%20Imperial%20application%20timeline" className="btn btn-primary" target="_blank" rel="noopener noreferrer">
              Get Your Custom Timeline
            </a>
          </div>
        </div>
      </section>

      {/* How GoStudy Helps (Process) */}
      <section className="section section-dark" id="how-we-help">
        <div className="container">
          <div className="section-header">
            <h2>How GoStudy International Supports You</h2>
            <p>Founded by Gianti Atmojo with a vision to democratize UK & Ireland education access, our team provides personalized, transparent, and affordable guidance every step of the way.</p>
          </div>
          
          <div className="process-grid">
            <div className="process-card">
              <div className="process-number">01</div>
              <h3>Initial Consultation</h3>
              <p>We start with a free 15-minute session (or longer paid consultation) to understand your goals, assess your profile, and discuss realistic options. No sales pressure—just honest guidance.</p>
            </div>
            
            <div className="process-card">
              <div className="process-number">02</div>
              <h3>Personalized Roadmap</h3>
              <p>Based on your timeline and target intake, we create a step-by-step action plan covering test prep, document preparation, university selection, and scholarship opportunities.</p>
            </div>
            
            <div className="process-card">
              <div className="process-number">03</div>
              <h3>Application Strategy & Document Review</h3>
              <p>We review your personal statement, CV, and supporting documents, providing detailed feedback. Our founder-led team ensures your application stands out—authentically.</p>
            </div>
            
            <div className="process-card">
              <div className="process-number">04</div>
              <h3>Submission Support</h3>
              <p>We guide you through the UCAS or direct application portal, ensure all documents are correctly formatted, and help you track submission deadlines and confirmations.</p>
            </div>
            
            <div className="process-card">
              <div className="process-number">05</div>
              <h3>Post-Offer Guidance & Visa Prep</h3>
              <p>Received your offer? Congratulations! We continue supporting you through visa applications, accommodation searches, and pre-departure preparations. You're not alone.</p>
            </div>
          </div>
          
          <div className="team-mention">
            <h3>Why Choose GoStudy?</h3>
            <ul>
              <li><strong>Founder-led approach:</strong> Gianti Atmojo personally oversees every case, supported by experienced team members including Vania Gowin, ensuring quality and consistency.</li>
              <li><strong>UK & Ireland specialists:</strong> We focus exclusively on UK and Ireland universities, giving us deep expertise and strong university connections.</li>
              <li><strong>Transparent pricing:</strong> No hidden fees. We explain our services and costs upfront.</li>
              <li><strong>Student-first mentality:</strong> Your success is our success. We don't push you toward universities with agent commissions—we recommend what's genuinely best for you.</li>
              <li><strong>Jakarta-based with global reach:</strong> We understand Indonesian students' needs while maintaining relationships with UK/Ireland institutions.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Lead Capture Section */}
      <section className="section section-alt" id="contact">
        <div className="container-narrow">
          <div className="section-header">
            <h2>Book Your Free Consultation</h2>
            <p>Ready to take the next step? Fill out the form below or reach out via WhatsApp. We'll respond within 1 business day.</p>
          </div>
          
          <div className="contact-wrapper">
            <form className="contact-form" action="#" method="POST">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input type="text" id="name" name="name" required placeholder="Your full name" />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input type="email" id="email" name="email" required placeholder="you@example.com" />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">WhatsApp Number *</label>
                  <input type="tel" id="phone" name="phone" required placeholder="+62812XXXXXXXX" />
                </div>
                
                <div className="form-group">
                  <label htmlFor="intake">Intended Intake</label>
                  <select id="intake" name="intake">
                    <option value="">Select intake</option>
                    <option value="sep2025">September 2025</option>
                    <option value="jan2026">January 2026</option>
                    <option value="sep2026">September 2026</option>
                    <option value="unsure">Not sure yet</option>
                  </select>
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="education">Current Education Level *</label>
                <select id="education" name="education" required>
                  <option value="">Select your current level</option>
                  <option value="sma">SMA / High School Senior</option>
                  <option value="gap">Gap Year Student</option>
                  <option value="s1">S1 / Undergraduate (current)</option>
                  <option value="s1-grad">S1 / Undergraduate (graduated)</option>
                  <option value="s2">S2 / Postgraduate</option>
                  <option value="professional">Working Professional</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Tell us about your goals</label>
                <textarea id="message" name="message" rows={5} placeholder="Which program at Imperial interests you? Any specific questions?"></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
                Submit Consultation Request
              </button>
              
              <p className="form-note">
                By submitting this form, you agree to be contacted by GoStudy International. We respect your privacy and will never share your information. We'll reply within 1 business day.
              </p>
            </form>
            
            <div className="contact-alternative">
              <h3>Prefer to chat directly?</h3>
              <p>Reach out via WhatsApp for instant communication. We typically respond within a few hours during business days.</p>
              <a 
                href="https://wa.me/62XXXXXXXXXXX?text=Hi%2C%20I%27d%20like%20to%20book%20a%20consultation%20for%20Imperial%20College%20London" 
                className="btn btn-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                style={{width: '100%', textAlign: 'center'}}
              >
                💬 Chat on WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="container-narrow">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Got questions? We've got answers. Here are the most common queries from students like you.</p>
          </div>
          
          <div className="faq-list">
            <div className="faq-item">
              <button className="faq-question">
                What are the requirements to apply to Imperial College London?
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-answer">
                <p>Requirements include: Strong academic record (minimum 3.3 GPA for undergrad, 3.5+ for postgrad), IELTS 6.5-7.0 (varies by program), strong personal statement, academic references, and relevant work/research experience for postgraduate programs. Imperial is highly competitive, so exceeding minimum requirements significantly improves your chances. We assess your full profile during consultation and provide honest feedback on competitiveness.</p>
              </div>
            </div>
            
            <div className="faq-item">
              <button className="faq-question">
                What IELTS score do I need for Imperial College London?
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-answer">
                <p>Most programs require IELTS overall 6.5-7.0, with no band below 6.0. Some competitive programs like Medicine or Business may require 7.0-7.5. We can help you confirm your program's specific requirements and recommend test prep strategies if your current score is below the threshold. Note that Imperial also accepts TOEFL iBT (92-100), PTE Academic, and other English tests—check the program page for alternatives.</p>
              </div>
            </div>
            
            <div className="faq-item">
              <button className="faq-question">
                How long does the application process take?
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-answer">
                <p>The full process typically takes 6-9 months: 1-2 months for test prep and document preparation, 1-2 months for applications, 4-8 weeks for university decisions, and 2-3 months for visa processing. Starting early gives you the best chances. If you're starting late, we can create an accelerated timeline, though this may limit scholarship opportunities and increase stress. Ideally, begin planning 12 months before your intended intake.</p>
              </div>
            </div>
            
            <div className="faq-item">
              <button className="faq-question">
                What scholarships are available for Imperial College London?
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-answer">
                <p>Imperial offers various scholarships including President's Scholarships (full funding), Faculty scholarships, and country-specific awards. External options include Chevening (fully-funded Master's), LPDP (Indonesian government), British Council GREAT Scholarships (£10,000), and private foundations (Tanoto, Sampoerna). We help identify suitable scholarships based on your profile and strengthen your applications. Scholarship success rates vary, but strong academic records, leadership experience, and compelling personal stories significantly improve chances.</p>
              </div>
            </div>
            
            <div className="faq-item">
              <button className="faq-question">
                Is there a fee for consultation with GoStudy?
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-answer">
                <p>We offer a FREE 15-minute initial consultation to understand your goals and provide preliminary guidance. This is genuinely free—no hidden catches. If you decide to work with us, our full consultation packages are transparently priced and tailored to your needs, covering everything from university selection to visa support. We explain all costs upfront during the initial call. Our fees are competitive and reflect the personalized, founder-led service we provide. No commissions from universities—we work for you.</p>
              </div>
            </div>
            
            <div className="faq-item">
              <button className="faq-question">
                What's the difference between studying in UK vs Ireland?
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-answer">
                <p>UK programs (including Imperial) are typically 1 year for Masters, highly research-focused, and globally prestigious. UK universities dominate global rankings, and a UK degree (especially from Imperial) carries exceptional weight. Ireland offers a more affordable cost of living, 2-year post-study work visa (vs 2 years in UK for most degrees), and strong industry connections, especially in tech and pharma. Both destinations offer excellent education—we specialize in both and can help you decide based on your career goals, budget, and preferences.</p>
              </div>
            </div>
            
            <div className="faq-item">
              <button className="faq-question">
                How do I get started with GoStudy?
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-answer">
                <p>Simply reach out via WhatsApp (+62XXXXXXXXXXX) or book a free 15-minute consultation using the form on this page. We'll assess your profile, discuss your goals, and create a personalized roadmap. No obligation, just honest guidance from our founder-led team. During the call, we'll explain how we can support you, answer your questions, and outline next steps if you choose to proceed. Most students find the initial consultation clarifying and valuable—even if they decide to apply independently.</p>
              </div>
            </div>
            
            <div className="faq-item">
              <button className="faq-question">
                When should I apply for September intake?
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-answer">
                <p>Applications typically open in September-October for the following year's September intake. We recommend starting preparation 12 months in advance, with applications submitted by January-March for the best chances of acceptance and scholarship consideration. Some competitive programs (especially Medicine, Business, and PhD programs) have earlier deadlines (October-January), so check specific program pages. Late applications (April-June) are sometimes accepted if spaces remain, but scholarship opportunities are limited. Early applications demonstrate strong interest and give you more time for visa processing.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="final-cta">
        <div className="container-narrow text-center">
          <h2>Your Imperial College London Journey Starts Here</h2>
          <p>
            Don't leave your future to chance. With GoStudy's expert guidance, transparent process, and founder-led approach, you'll navigate the application with confidence. Let's turn your Imperial dream into reality.
          </p>
          
          <div className="btn-group">
            <a 
              href="https://wa.me/62XXXXXXXXXXX?text=Hi%2C%20I%27m%20ready%20to%20start%20my%20Imperial%20application%20journey" 
              className="btn btn-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
            <a href="#contact" className="btn btn-primary">
              Book Free Consultation
            </a>
          </div>
          
          <p className="cta-footer-note">
            Join hundreds of Indonesian students who trusted GoStudy for their UK & Ireland education journey.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>GoStudy International</h3>
              <p style={{color: 'rgba(255, 255, 255, 0.7)'}}>
                Expert study abroad consultation for UK & Ireland universities. Empowering Indonesian students to achieve their global education dreams since 2021.
              </p>
              <p style={{color: 'rgba(255, 255, 255, 0.7)'}}>
                <strong>By Aspectama</strong>
              </p>
            </div>
            
            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul className="footer-links">
                <li><a href="https://www.gostudy-int.com/united-kingdom">Study in UK</a></li>
                <li><a href="https://www.gostudy-int.com/ireland">Study in Ireland</a></li>
                <li><a href="https://www.gostudy-int.com/our-team">Our Team</a></li>
                <li><a href="https://www.gostudy-int.com/contact">Contact Us</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h3>Location</h3>
              <p style={{color: 'rgba(255, 255, 255, 0.7)'}}>
                Based in Jakarta, Indonesia<br />
                Serving students across Indonesia
              </p>
              <p style={{color: 'rgba(255, 255, 255, 0.7)', marginTop: 'var(--spacing-sm)'}}>
                <strong>WhatsApp:</strong> +62XXXXXXXXXXX
              </p>
            </div>
            
            <div className="footer-section">
              <h3>Resources</h3>
              <ul className="footer-links">
                <li><a href="#timeline">Application Timeline</a></li>
                <li><a href="#scholarships">Scholarship Guide</a></li>
                <li><a href="#requirements">Entry Requirements</a></li>
                <li><a href="#fees">Budget Planning</a></li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2024 GoStudy International (by Aspectama). All rights reserved.</p>
            <div className="footer-disclaimer">
              <strong>Disclaimer:</strong> GoStudy International is an independent education consultancy. We are not affiliated with Imperial College London or any university mentioned on this page. All university names, logos, and trademarks are property of their respective institutions. Fee estimates and timelines provided are for guidance only and subject to change by universities. We recommend verifying all information on official university websites. Our role is to provide consultation and application support—final admission decisions are made solely by universities.
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky WhatsApp Button */}
      <a 
        href="https://wa.me/62XXXXXXXXXXX?text=Hi%2C%20I%20want%20to%20learn%20more%20about%20applying%20to%20Imperial%20College%20London" 
        className="sticky-whatsapp" 
        aria-label="Chat on WhatsApp"
        target="_blank"
        rel="noopener noreferrer"
      >
        💬
      </a>

      {/* Mobile Sticky CTA */}
      <div className="mobile-sticky-cta">
        <a 
          href="https://wa.me/62XXXXXXXXXXX?text=Hi%2C%20I%20want%20to%20learn%20more%20about%20applying%20to%20Imperial%20College%20London" 
          className="btn btn-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
        >
          💬 Start WhatsApp Chat
        </a>
      </div>
    </>
  )
}
