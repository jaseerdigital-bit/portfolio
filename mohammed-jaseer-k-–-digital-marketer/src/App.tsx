/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {type KeyboardEvent, useRef, useState} from 'react';

interface Lens {
  id: string;
  panelId: string;
  label: string;
  heading: string;
  description: string;
  items: string[];
}

const LENSES: Lens[] = [
  {
    id: 't0',
    panelId: 'p0',
    label: 'Paid ads',
    heading: 'What does this audience need to see?',
    description:
      'I build Meta and Google campaigns around one clear goal, then test and refine them.',
    items: [
      'Facebook and Instagram campaigns',
      'Search, display and video ads on Google',
      'A/B testing and bid adjustments',
    ],
  },
  {
    id: 't1',
    panelId: 'p1',
    label: 'Search',
    heading: 'What are people actually searching for?',
    description:
      'Good SEO starts with keywords and ends with pages people find useful.',
    items: [
      'Keyword research and competitor analysis',
      'On-page and off-page SEO',
      'Meta tags, content and landing pages',
      'Two sites on Google’s first page',
    ],
  },
  {
    id: 't2',
    panelId: 'p2',
    label: 'Social',
    heading: 'Is this worth a second look?',
    description:
      'Consistent, visual content that keeps the brand present and the audience talking.',
    items: [
      'Facebook, Instagram, WhatsApp, LinkedIn',
      'Content planning and scheduling',
      'Canva designs and Mailchimp emails',
    ],
  },
  {
    id: 't3',
    panelId: 'p3',
    label: 'Analytics',
    heading: 'What did the numbers say?',
    description:
      'Every campaign ends with a report that shows what worked and what to change.',
    items: [
      'Google Analytics and Search Console',
      'Keyword Planner and Microsoft Clarity',
      'Meta Business Suite and reports',
    ],
  },
];

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function showTab(index: number) {
    setActiveIndex(index);
    tabRefs.current[index]?.focus();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === 'ArrowRight') {
      showTab((index + 1) % LENSES.length);
    } else if (e.key === 'ArrowLeft') {
      showTab((index + LENSES.length - 1) % LENSES.length);
    }
  }

  return (
    <>
      <header className="top">
        <div className="wrap">
          <a className="brand" href="#top">
            <span>MOHAMMED JASEER K</span>
          </a>
          <nav className="m">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#approach">Approach</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="pill a" href="#contact">
            Let’s talk ↗
          </a>
        </div>
      </header>

      <main id="top">
        <div className="wrap">
          <div className="hero">
            <div className="eyebrow">
              SEO &amp; digital marketing executive{' '}
              <span className="eyebrow-sep">/</span> Kottakkal, Kerala
            </div>
            <h1 className="hero-name">I’m Mohammed Jaseer K</h1>
            <p>
              In six months at QNAYDS LLP I’ve worked on SEO, Google Ads, Meta
              Ads and social, and helped two company websites reach Google’s
              first page.
            </p>
            <div className="row">
              <a className="pill d" href="#approach">
                Explore my approach →
              </a>
            </div>
          </div>

          <section id="about">
            <div className="eyebrow">About</div>
            <h2>Six months in, still learning fast</h2>
            <div className="about">
              <div>
                <p>
                  I’m a creative, adaptable marketer who likes SEO that shows up
                  in real rankings and ads that are tested before they are
                  scaled.
                </p>
                <p>
                  I also work with WordPress, Shopify, Canva and Google AI
                  Studio, so I can take an idea from campaign to website. I
                  speak Malayalam and English, with basic Hindi and Arabic.
                </p>
              </div>
              <div className="facts">
                <h3>Certifications</h3>
                <ul>
                  <li>
                    Google Analytics Certification <span>Google, May 2026</span>
                  </li>
                  <li>
                    Digital Marketing Certification{' '}
                    <span>HubSpot Academy, May 2026</span>
                  </li>
                  <li>
                    SEO Essentials with Semrush{' '}
                    <span>Semrush Academy, May 2026</span>
                  </li>
                  <li>
                    Intensive Digital Marketing{' '}
                    <span>Metodigit Academy, Nov 2025 – Apr 2026</span>
                  </li>
                </ul>
                <h3>Education</h3>
                <ul>
                  <li>
                    BA Sociology <span>University of Calicut, 2023</span>
                  </li>
                  <li>
                    Higher Secondary, Kerala <span>2020</span>
                  </li>
                </ul>
                <h3>Languages</h3>
                <ul>
                  <li>Malayalam</li>
                  <li>English</li>
                  <li>
                    Hindi <span>Basic</span>
                  </li>
                  <li>
                    Arabic <span>Basic</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        <section id="experience" className="experience">
          <div className="wrap">
            <div className="eyebrow">Experience</div>
            <h2>Where I’ve been learning by doing</h2>
            <div className="proof">
              <a href="https://ai-academy.qnayds.in">
                <b>5th</b>
                <span>Google position for ai-academy.qnayds.in</span>
              </a>
              <a href="https://hackers-academy.qnayds.in">
                <b>7th</b>
                <span>Google position for hackers-academy.qnayds.in</span>
              </a>
              <div>
                <b>6 mo</b>
                <span>of hands-on work at QNAYDS LLP</span>
              </div>
            </div>
            <article className="job">
              <div className="when">
                JUN 2026 – NOV 2026
                <br />
                MANJERI, KERALA
              </div>
              <div>
                <h3>QNAYDS LLP</h3>
                <div className="role">SEO &amp; Digital Marketing Executive</div>
                <ul>
                  <li>
                    <b>SEO:</b> worked on two company websites that now rank on
                    Google’s first page (5th and 7th).
                  </li>
                  <li>
                    Keyword research, competitor analysis, and on-page and
                    off-page SEO.
                  </li>
                  <li>
                    Optimised content, meta tags and landing pages, and fixed SEO
                    issues.
                  </li>
                  <li>
                    <b>Meta Ads:</b> ran Facebook and Instagram lead-generation
                    ads and improved them with A/B testing.
                  </li>
                  <li>
                    <b>Google Ads:</b> managed search, display and video
                    campaigns, adjusting bids on performance.
                  </li>
                  <li>
                    <b>Social:</b> managed content, scheduling and audience
                    engagement.
                  </li>
                  <li>
                    <b>Reporting:</b> Google Analytics and Google Search Console.
                  </li>
                </ul>
              </div>
            </article>
            <article className="job">
              <div className="when">
                MAY 2026
                <br />
                KOTTAKKAL, KERALA
              </div>
              <div>
                <h3>Metodigit Academy</h3>
                <div className="role">Digital Marketing Intern</div>
                <ul>
                  <li>
                    Worked in the web design team on a project for{' '}
                    <b>Hattan Khobar</b>, Saudi Arabia.
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        <div className="wrap">
          <div className="lens" id="approach">
            <div className="lab">Choose a lens to explore</div>
            <div role="tablist" aria-label="Marketing lenses">
              {LENSES.map((lens, index) => {
                const selected = activeIndex === index;
                return (
                  <button
                    key={lens.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={lens.id}
                    aria-controls={lens.panelId}
                    aria-selected={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => showTab(index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                  >
                    {lens.label}
                  </button>
                );
              })}
            </div>
            {LENSES.map((lens, index) => (
              <div
                key={lens.panelId}
                role="tabpanel"
                id={lens.panelId}
                aria-labelledby={lens.id}
                hidden={activeIndex !== index}
              >
                <div>
                  <h3>{lens.heading}</h3>
                  <p>{lens.description}</p>
                </div>
                <ul>
                  {lens.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <section className="contact" id="contact">
          <h2>Have a campaign in mind?</h2>
          <p>
            Tell me about your brand and what you want to achieve. I’ll reply
            with how I’d start.
          </p>
          <div className="row">
            <a className="pill d" href="https://wa.me/918891517659">
              WhatsApp ↗
            </a>
            <a className="pill" href="mailto:jaseerdigital@gmail.com">
              jaseerdigital@gmail.com
            </a>
            <a className="pill" href="tel:+918891517659">
              +91 88915 17659
            </a>
            <a
              className="pill"
              href="https://linkedin.com/in/mohammed-jaseer-digitalmarketer"
            >
              LinkedIn ↗
            </a>
          </div>
          </section>
        </div>
      </main>
      <footer className="wrap">© Mohammed Jaseer K · Kottakkal, Kerala</footer>
    </>
  );
}
