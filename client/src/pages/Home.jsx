import { Link } from 'react-router';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

function Home() {
  return (
    <>
      {/* HERO */}

      <section className="gatherelle-hero">

        <Container>

          <Row className="align-items-center">

            <Col lg={7}>

              <p className="gatherelle-eyebrow">
                Celebrations made beautifully simple
              </p>

              <h1>
                Find the perfect planner
                for your special event.
              </h1>

              <div className="gatherelle-divider-left" />

              <p className="lead mt-4 mb-4">
                Gatherelle connects clients with
                party planners who can help bring
                birthdays, graduations, baby showers,
                anniversaries, and special occasions
                to life.
              </p>

              <div className="d-flex flex-wrap gap-3">

                <Button
                  as={Link}
                  to="/planners"
                  variant="dark"
                  size="lg"
                >
                  Find a Planner
                </Button>

                <Button
                  as={Link}
                  to="/admin/login"
                  variant="outline-dark"
                  size="lg"
                >
                  Planner Login
                </Button>

              </div>

            </Col>


            <Col
              lg={5}
              className="mt-5 mt-lg-0"
            >

              <div className="gatherelle-hero-card">

                <div className="gatherelle-sparkle">
                  ✦
                </div>

                <h3>
                  Your event starts here.
                </h3>

                <p>
                  Browse planners by location,
                  explore their profiles, and send
                  your event inquiry directly to
                  the planner you choose.
                </p>

                <div className="gatherelle-mini-feature">
                  <span>♡</span>
                  Personalized planner profiles
                </div>

                <div className="gatherelle-mini-feature">
                  <span>✦</span>
                  Location-based searching
                </div>

                <div className="gatherelle-mini-feature">
                  <span>♡</span>
                  Easy client inquiries
                </div>

              </div>

            </Col>

          </Row>

        </Container>

      </section>


      {/* HOW IT WORKS */}

      <section className="py-5">

        <Container>

          <div className="text-center mb-5">

            <p className="gatherelle-eyebrow">
              Simple from start to celebration
            </p>

            <h2 className="gatherelle-page-title">
              How Gatherelle Works
            </h2>

            <div className="gatherelle-divider" />

            <p className="gatherelle-subtitle">
              Finding the right planner should
              feel exciting, not overwhelming.
            </p>

          </div>


          <Row className="g-4">

            <Col md={4}>

              <Card
                className="
                  h-100
                  gatherelle-feature-card
                  gatherelle-feature-rose
                "
              >

                <Card.Body className="text-center p-4">

                  <div
                    className="
                      gatherelle-step-number
                      step-rose
                    "
                  >
                    1
                  </div>

                  <Card.Title>
                    Find a Planner
                  </Card.Title>

                  <Card.Text>
                    Search by city, county,
                    state, or ZIP code to find
                    planners serving your area.
                  </Card.Text>

                </Card.Body>

              </Card>

            </Col>


            <Col md={4}>

              <Card
                className="
                  h-100
                  gatherelle-feature-card
                  gatherelle-feature-blue
                "
              >

                <Card.Body className="text-center p-4">

                  <div
                    className="
                      gatherelle-step-number
                      step-blue
                    "
                  >
                    2
                  </div>

                  <Card.Title>
                    Choose Your Match
                  </Card.Title>

                  <Card.Text>
                    Review each planner's
                    information, specialties,
                    service area, and profile.
                  </Card.Text>

                </Card.Body>

              </Card>

            </Col>


            <Col md={4}>

              <Card
                className="
                  h-100
                  gatherelle-feature-card
                  gatherelle-feature-sage
                "
              >

                <Card.Body className="text-center p-4">

                  <div
                    className="
                      gatherelle-step-number
                      step-sage
                    "
                  >
                    3
                  </div>

                  <Card.Title>
                    Send Your Inquiry
                  </Card.Title>

                  <Card.Text>
                    Tell your selected planner
                    about your event. No client
                    account is required.
                  </Card.Text>

                </Card.Body>

              </Card>

            </Col>

          </Row>

        </Container>

      </section>


      {/* EVENTS */}

      <section className="gatherelle-soft-section py-5">

        <Container>

          <div className="text-center mb-5">

            <p className="gatherelle-eyebrow">
              Moments worth celebrating
            </p>

            <h2 className="gatherelle-page-title">
              Events We Help Bring Together
            </h2>

            <div className="gatherelle-divider" />

          </div>


          <Row className="g-4">

            <Col sm={6} lg={3}>

              <div
                className="
                  gatherelle-event-tile
                  event-birthday
                "
              >

                <div className="gatherelle-event-icon">
                  🎂
                </div>

                <h5>
                  Birthdays
                </h5>

                <p>
                  From intimate gatherings
                  to milestone celebrations.
                </p>

              </div>

            </Col>


            <Col sm={6} lg={3}>

              <div
                className="
                  gatherelle-event-tile
                  event-graduation
                "
              >

                <div className="gatherelle-event-icon">
                  🎓
                </div>

                <h5>
                  Graduations
                </h5>

                <p>
                  Celebrate hard work and
                  exciting new beginnings.
                </p>

              </div>

            </Col>


            <Col sm={6} lg={3}>

              <div
                className="
                  gatherelle-event-tile
                  event-baby
                "
              >

                <div className="gatherelle-event-icon">
                  ♡
                </div>

                <h5>
                  Baby Showers
                </h5>

                <p>
                  Create a sweet and memorable
                  welcome for a growing family.
                </p>

              </div>

            </Col>


            <Col sm={6} lg={3}>

              <div
                className="
                  gatherelle-event-tile
                  event-special
                "
              >

                <div className="gatherelle-event-icon">
                  ✦
                </div>

                <h5>
                  Special Occasions
                </h5>

                <p>
                  Anniversaries and celebrations
                  worth remembering.
                </p>

              </div>

            </Col>

          </Row>

        </Container>

      </section>


      {/* ABOUT */}

      <section className="py-5">

        <Container>

          <Row className="align-items-center g-5">

            <Col lg={6}>

              <div className="gatherelle-about-box">

                <span className="gatherelle-about-symbol">
                  ✦
                </span>

                <h2>
                  Gather beautifully.
                </h2>

                <p>
                  Every celebration begins with
                  people coming together. Gatherelle
                  makes it easier for clients and
                  planners to connect.
                </p>

              </div>

            </Col>


            <Col lg={6}>

              <p className="gatherelle-eyebrow">
                About Gatherelle
              </p>

              <h2 className="gatherelle-page-title">
                Designed around meaningful
                celebrations.
              </h2>

              <div className="gatherelle-divider-left" />

              <p className="mt-4">
                Gatherelle gives independent
                party planners their own space
                to manage client inquiries while
                giving clients an easy way to
                discover planners.
              </p>

              <p>
                Clients do not need an account.
                They simply find a planner,
                share their event information,
                and submit an inquiry.
              </p>

              <Button
                as={Link}
                to="/planners"
                variant="outline-dark"
              >
                Browse Party Planners
              </Button>

            </Col>

          </Row>

        </Container>

      </section>


      {/* CTA */}

      <section className="pb-5">

        <Container>

          <div className="gatherelle-cta text-center">

            <p className="gatherelle-eyebrow">
              Ready to start planning?
            </p>

            <h2>
              Your celebration deserves
              the right planner.
            </h2>

            <p>
              Browse Gatherelle's party planners
              and find someone who serves your area.
            </p>

            <Button
              as={Link}
              to="/planners"
              variant="dark"
              size="lg"
            >
              Find Your Planner
            </Button>

          </div>

        </Container>

      </section>
    </>
  );
}

export default Home;