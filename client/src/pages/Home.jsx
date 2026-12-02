import { Link } from 'react-router';

import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';

const celebrations = [
  {
    icon: '🎂',
    name: 'Birthdays',
    color: 'rose',
  },
  {
    icon: '💍',
    name: 'Weddings',
    color: 'gold',
  },
  {
    icon: '🎓',
    name: 'Graduations',
    color: 'blue',
  },
  {
    icon: '🎉',
    name: 'Special Events',
    color: 'sage',
  },
];

const colors = [
  '#7c1720',
  '#d9a6a0',
  '#d5ad6d',
  '#a8b7a0',
  '#a9bbc8',
];

function Home() {

  return (

    <main className="party-home">

      {/* PARTY HERO SECTION */}

      <section className="party-hero">

        {/* CONFETTI DECORATIONS */}

        <div
          className="party-confetti"
          aria-hidden="true"
        >

          {Array.from({ length: 65 }, (_, index) => (

            <span
              key={index}
              className="confetti-piece"
              style={{
                '--confetti-color':
                  colors[index % colors.length],

                '--confetti-left':
                  `${(index * 37.7) % 100}%`,

                '--confetti-top':
                  `${(index * 23.9) % 100}%`,

                '--confetti-rotation':
                  `${index * 43}deg`,

                '--confetti-delay':
                  `${index % 7}s`,
              }}
            />

          ))}

        </div>


        {/* LEFT BALLOONS */}

        <div
          className="party-balloons balloons-left"
          aria-hidden="true"
        >

          <div className="party-balloon balloon-rose" />

          <div className="party-balloon balloon-gold" />

          <div className="party-balloon balloon-sage" />

          <div className="party-balloon balloon-burgundy" />

        </div>


        {/* RIGHT BALLOONS */}

        <div
          className="party-balloons balloons-right"
          aria-hidden="true"
        >

          <div className="party-balloon balloon-blue" />

          <div className="party-balloon balloon-rose" />

          <div className="party-balloon balloon-gold" />

          <div className="party-balloon balloon-sage" />

        </div>


        {/* STREAMERS */}

        <div
          className="party-streamer streamer-left"
          aria-hidden="true"
        />

        <div
          className="party-streamer streamer-right"
          aria-hidden="true"
        />


        {/* MAIN HOMEPAGE CONTENT */}

        <Container className="party-hero-content">

          <p className="party-eyebrow">

            ✦ Let's celebrate together ✦

          </p>

          <h1 className="party-title">

            Every moment

            <span>

              deserves a party.

            </span>

          </h1>

          <div className="party-divider" />

          <p className="party-description">

            From life's little moments to life's
            biggest milestones, find the perfect
            planner to bring your celebration
            to life.

          </p>


          {/* MAIN BUTTONS */}

          <div className="party-actions">

            <Button
              as={Link}
              to="/planners"
              className="party-primary-button"
            >

              Find Your Planner →

            </Button>

            <Button
              as={Link}
              to="/admin/signup"
              className="party-secondary-button"
            >

              Become a Planner

            </Button>

          </div>

          <p className="party-tagline">

            Plan • Gather • Celebrate

          </p>

        </Container>

      </section>


      {/* CELEBRATION CATEGORIES */}

      <section className="party-celebrations">

        <Container>

          <h2 className="party-section-title">

            A Reason to Celebrate

          </h2>

          <div className="celebration-grid">

            {celebrations.map(celebration => (

              <div
                className="celebration-item"
                key={celebration.name}
              >

                <div
                  className={
                    `celebration-icon celebration-${celebration.color}`
                  }
                  aria-hidden="true"
                >

                  {celebration.icon}

                </div>

                <span>

                  {celebration.name}

                </span>

              </div>

            ))}

          </div>

        </Container>

      </section>


      {/* HOW GATHERELLE WORKS */}

      <section className="party-how-it-works">

        <Container>

          <h2 className="party-section-title">

            Your Celebration in Three Simple Steps

          </h2>

          <div className="party-steps">

            <div className="party-step">

              <span className="party-step-number">

                1

              </span>

              <div>

                <h3>Find a Planner</h3>

                <p>Discover talented planners near you.</p>

              </div>

            </div>


            <span
              className="party-step-arrow"
              aria-hidden="true"
            >

              →

            </span>


            <div className="party-step">

              <span className="party-step-number">

                2

              </span>

              <div>

                <h3>Submit an Inquiry</h3>

                <p>Share your vision and event details.</p>

              </div>

            </div>


            <span
              className="party-step-arrow"
              aria-hidden="true"
            >

              →

            </span>


            <div className="party-step">

              <span className="party-step-number">

                3

              </span>

              <div>

                <h3>Celebrate!</h3>

                <p>Connect with your planner.</p>

              </div>

            </div>

          </div>

        </Container>

      </section>


      {/* FOOTER */}

      <footer className="party-footer">

        <Container>

          <p>

            © {new Date().getFullYear()} Gatherelle
            · Making every moment memorable.

          </p>

        </Container>

      </footer>

    </main>

  );
}

export default Home;