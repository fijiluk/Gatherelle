import { useState } from 'react';
import { Link } from 'react-router';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Accordion from 'react-bootstrap/Accordion';
import Modal from 'react-bootstrap/Modal';

import SupportRequestForm
  from '../components/SupportRequestForm.jsx';

function HelpCenter() {

  const [activeGuide, setActiveGuide] = useState(null);

  const [showSupportForm, setShowSupportForm] =
    useState(false);

  function closeGuide() {
    setActiveGuide(null);
  }

  function openSupportForm() {
    setActiveGuide(null);
    setShowSupportForm(true);
  }

  const faqs = [
    {
      question: 'Do I need an account to submit an inquiry?',
      answer:
        'No. Clients can search for planners and submit event inquiries without creating an account.',
    },
    {
      question: 'How do I find a planner in my area?',
      answer:
        'Visit the Find a Planner page and search by city, county, state, or ZIP code.',
    },
    {
      question: 'What happens after I submit an inquiry?',
      answer:
        'Your inquiry is assigned to your selected planner. The planner can review your event information and contact you directly.',
    },
    {
      question: 'Does submitting an inquiry confirm my booking?',
      answer:
        'No. Submitting an inquiry expresses interest in a planner’s services. Booking arrangements must be discussed directly with your planner.',
    },
    {
      question: 'How do I create a planner account?',
      answer:
        'Select Admin from the navigation menu, then select Create Account. Complete the registration form and sign in.',
    },
    {
      question: 'How do I update my planner profile?',
      answer:
        'Sign in to your administrator dashboard, select Profile, update your information, and click Save Profile.',
    },
    {
      question: 'Who can see my event inquiry?',
      answer:
        'Your inquiry is assigned to the planner you selected and is intended to be accessible through that planner’s dashboard.',
    },
    {
      question: 'What if no planners appear in my search?',
      answer:
        'Check your spelling, try a nearby location, or clear your search to view all available planners.',
    },
    {
      question: 'Does Gatherelle handle payments?',
      answer:
        'No. Gatherelle focuses on connecting clients with planners and managing inquiries. Payments, invoices, and contracts are handled outside the platform.',
    },
  ];

  return (
    <>

      {/* HELP CENTER HEADER */}

      <section className="help-hero">

        <Container className="text-center">

          <div className="help-hero-icon">
            ♡
          </div>

          <p className="gatherelle-eyebrow">
            We're here for you
          </p>

          <h1 className="gatherelle-page-title">
            How can we help you?
          </h1>

          <div className="gatherelle-divider" />

          <p className="help-hero-description">
            Everything you need to know about
            using Gatherelle.
          </p>

        </Container>

      </section>


      {/* MAIN HELP CENTER CONTENT */}

      <Container className="help-main py-5">

        {/* HELP CARDS */}

        <Row className="g-4 mb-5">

          {/* CLIENT GUIDE CARD */}

          <Col md={4}>

            <Card className="h-100 help-category-card help-client">

              <Card.Body>

                <div className="help-category-icon">
                  ♡
                </div>

                <h4>Client Guide</h4>

                <p>
                  Find a party planner and learn
                  how to submit your event inquiry.
                </p>

                <Button
                  variant="outline-dark"
                  className="mt-auto"
                  onClick={() => setActiveGuide('client')}
                >
                  View Guide
                </Button>

              </Card.Body>

            </Card>

          </Col>


          {/* PLANNER GUIDE CARD */}

          <Col md={4}>

            <Card className="h-100 help-category-card help-planner">

              <Card.Body>

                <div className="help-category-icon">
                  ✦
                </div>

                <h4>Planner Guide</h4>

                <p>
                  Learn how to manage your
                  account, profile, and client inquiries.
                </p>

                <Button
                  variant="outline-dark"
                  className="mt-auto"
                  onClick={() => setActiveGuide('planner')}
                >
                  View Guide
                </Button>

              </Card.Body>

            </Card>

          </Col>


          {/* TECHNICAL SUPPORT CARD */}

          <Col md={4}>

            <Card className="h-100 help-category-card help-support">

              <Card.Body>

                <div className="help-category-icon">
                  ✉
                </div>

                <h4>Technical Support</h4>

                <p>
                  Find solutions to common
                  technical and account problems.
                </p>

                <Button
                  variant="outline-dark"
                  className="mt-auto"
                  onClick={() => setActiveGuide('support')}
                >
                  Get Help
                </Button>

              </Card.Body>

            </Card>

          </Col>

        </Row>


        {/* FREQUENTLY ASKED QUESTIONS */}

        <div className="help-faq-container">

          <div className="text-center mb-4">

            <p className="gatherelle-eyebrow">
              Good to know
            </p>

            <h2 className="gatherelle-page-title">
              Frequently Asked Questions
            </h2>

            <div className="gatherelle-divider" />

          </div>

          <Accordion className="help-accordion">

            {faqs.map((faq, index) => (

              <Accordion.Item
                eventKey={String(index)}
                key={faq.question}
              >

                <Accordion.Header>
                  {faq.question}
                </Accordion.Header>

                <Accordion.Body>
                  {faq.answer}
                </Accordion.Body>

              </Accordion.Item>

            ))}

          </Accordion>

        </div>


        {/* CONTACT SUPPORT BANNER */}

        <div className="help-contact-banner text-center mt-5">

          <h3>Still need assistance?</h3>

          <p>
            We're here to make your Gatherelle
            experience as simple as possible.
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-3">

            <Button
              variant="outline-dark"
              onClick={() => setActiveGuide('support')}
            >
              Get Technical Help
            </Button>

            <Button
              className="support-submit-button"
              onClick={openSupportForm}
            >
              Submit a Support Request
            </Button>

          </div>

        </div>

      </Container>


      {/* =====================================
          CLIENT GUIDE POPUP
          ===================================== */}

      <Modal
        show={activeGuide === 'client'}
        onHide={closeGuide}
        centered
        size="lg"
        scrollable
        className="help-modal"
        aria-labelledby="client-guide-title"
      >

        <Modal.Header closeButton>

          <Modal.Title id="client-guide-title">
            Client User Guide
          </Modal.Title>

        </Modal.Header>

        <Modal.Body>

          <p className="text-muted">
            Follow these simple steps to
            find a planner for your event.
          </p>


          <div className="help-guide-step">

            <span className="help-step-number">
              1
            </span>

            <div>

              <h5>Find a Planner</h5>

              <p>
                Select Find a Planner from
                the navigation menu.
              </p>

            </div>

          </div>


          <div className="help-guide-step">

            <span className="help-step-number">
              2
            </span>

            <div>

              <h5>Search Your Location</h5>

              <p>
                Enter your city, county, state,
                or ZIP code to find available planners.
              </p>

            </div>

          </div>


          <div className="help-guide-step">

            <span className="help-step-number">
              3
            </span>

            <div>

              <h5>Choose Your Planner</h5>

              <p>
                Review planner profiles and
                select Work With This Planner.
              </p>

            </div>

          </div>


          <div className="help-guide-step">

            <span className="help-step-number">
              4
            </span>

            <div>

              <h5>Submit Your Inquiry</h5>

              <p>
                Complete your contact information
                and event details, then submit
                your inquiry.
              </p>

            </div>

          </div>

        </Modal.Body>

        <Modal.Footer>

          <Button
            variant="outline-dark"
            onClick={closeGuide}
          >
            Close
          </Button>

          <Button
            as={Link}
            to="/planners"
            variant="dark"
            onClick={closeGuide}
          >
            Find a Planner
          </Button>

        </Modal.Footer>

      </Modal>


      {/* =====================================
          PLANNER GUIDE POPUP
          ===================================== */}

      <Modal
        show={activeGuide === 'planner'}
        onHide={closeGuide}
        centered
        size="lg"
        scrollable
        className="help-modal"
        aria-labelledby="planner-guide-title"
      >

        <Modal.Header closeButton>

          <Modal.Title id="planner-guide-title">
            Planner User Guide
          </Modal.Title>

        </Modal.Header>

        <Modal.Body>

          <Accordion
            defaultActiveKey="0"
            className="help-accordion"
          >

            {/* CREATING AN ACCOUNT */}

            <Accordion.Item eventKey="0">

              <Accordion.Header>
                Creating an Account
              </Accordion.Header>

              <Accordion.Body>

                <ol>
                  <li>Select Admin.</li>
                  <li>Select Create Account.</li>
                  <li>Complete the registration form.</li>
                  <li>Create and confirm your password.</li>
                  <li>Submit your registration.</li>
                </ol>

              </Accordion.Body>

            </Accordion.Item>


            {/* SIGNING IN */}

            <Accordion.Item eventKey="1">

              <Accordion.Header>
                Signing In
              </Accordion.Header>

              <Accordion.Body>

                <ol>
                  <li>Open the Admin Login page.</li>
                  <li>Enter your username and password.</li>
                  <li>Select Sign In.</li>
                  <li>Your dashboard will open.</li>
                </ol>

              </Accordion.Body>

            </Accordion.Item>


            {/* MANAGING YOUR PROFILE */}

            <Accordion.Item eventKey="2">

              <Accordion.Header>
                Managing Your Profile
              </Accordion.Header>

              <Accordion.Body>

                <ol>

                  <li>Sign in to your dashboard.</li>

                  <li>Select Profile.</li>

                  <li>Update your personal information.</li>

                  <li>
                    Add your business name,
                    biography, and specialties.
                  </li>

                  <li>Update your service locations.</li>

                  <li>Select Save Profile.</li>

                </ol>

              </Accordion.Body>

            </Accordion.Item>


            {/* MANAGING INQUIRIES */}

            <Accordion.Item eventKey="3">

              <Accordion.Header>
                Managing Client Inquiries
              </Accordion.Header>

              <Accordion.Body>

                <ol>
                  <li>Open your dashboard.</li>
                  <li>Review assigned client inquiries.</li>
                  <li>Search, filter, or sort your inquiries.</li>
                  <li>Select View Details.</li>
                  <li>Contact your client directly.</li>
                </ol>

              </Accordion.Body>

            </Accordion.Item>


            {/* INQUIRY STATUSES */}

            <Accordion.Item eventKey="4">

              <Accordion.Header>
                Updating Inquiry Statuses
              </Accordion.Header>

              <Accordion.Body>

                <div className="help-status-list">

                  <div className="help-status-item">

                    <span className="help-status-pill status-new">
                      New
                    </span>

                    <span>
                      An inquiry has been received.
                    </span>

                  </div>


                  <div className="help-status-item">

                    <span className="help-status-pill status-contacted">
                      Contacted
                    </span>

                    <span>
                      You have contacted the client.
                    </span>

                  </div>


                  <div className="help-status-item">

                    <span className="help-status-pill status-booked">
                      Booked
                    </span>

                    <span>
                      The client has agreed to move forward.
                    </span>

                  </div>


                  <div className="help-status-item">

                    <span className="help-status-pill status-completed">
                      Completed
                    </span>

                    <span>
                      The event or service has been completed.
                    </span>

                  </div>

                </div>

              </Accordion.Body>

            </Accordion.Item>


            {/* SIGNING OUT */}

            <Accordion.Item eventKey="5">

              <Accordion.Header>
                Signing Out
              </Accordion.Header>

              <Accordion.Body>

                Select Logout from your dashboard
                when you have finished managing
                your client inquiries.

              </Accordion.Body>

            </Accordion.Item>

          </Accordion>

        </Modal.Body>

        <Modal.Footer>

          <Button
            variant="outline-dark"
            onClick={closeGuide}
          >
            Close
          </Button>

          <Button
            as={Link}
            to="/admin/login"
            variant="dark"
            onClick={closeGuide}
          >
            Planner Login
          </Button>

        </Modal.Footer>

      </Modal>


      {/* =====================================
          TECHNICAL SUPPORT POPUP
          ===================================== */}

      <Modal
        show={activeGuide === 'support'}
        onHide={closeGuide}
        centered
        size="lg"
        scrollable
        className="help-modal"
        aria-labelledby="technical-support-title"
      >

        <Modal.Header closeButton>

          <Modal.Title id="technical-support-title">
            Technical Support
          </Modal.Title>

        </Modal.Header>

        <Modal.Body>

          <Accordion className="help-accordion">

            {/* LOGIN PROBLEMS */}

            <Accordion.Item eventKey="0">

              <Accordion.Header>
                Unable to sign in?
              </Accordion.Header>

              <Accordion.Body>

                <ul>
                  <li>Check your username and password.</li>
                  <li>Make sure Caps Lock is turned off.</li>
                  <li>Confirm that your account exists.</li>
                  <li>Refresh the page and try again.</li>
                </ul>

              </Accordion.Body>

            </Accordion.Item>


            {/* INQUIRY PROBLEMS */}

            <Accordion.Item eventKey="1">

              <Accordion.Header>
                Unable to submit an inquiry?
              </Accordion.Header>

              <Accordion.Body>

                <ul>
                  <li>Confirm that a planner is selected.</li>
                  <li>Complete all required fields.</li>
                  <li>Check your email address.</li>
                  <li>Check your internet connection.</li>
                </ul>

              </Accordion.Body>

            </Accordion.Item>


            {/* WEBSITE PROBLEMS */}

            <Accordion.Item eventKey="2">

              <Accordion.Header>
                Website not loading?
              </Accordion.Header>

              <Accordion.Body>

                <ul>
                  <li>Refresh your browser.</li>
                  <li>Check your internet connection.</li>
                  <li>Try a different web browser.</li>
                </ul>

              </Accordion.Body>

            </Accordion.Item>


            {/* PROFILE PROBLEMS */}

            <Accordion.Item eventKey="3">

              <Accordion.Header>
                Profile changes not appearing?
              </Accordion.Header>

              <Accordion.Body>

                <ul>
                  <li>Confirm that you selected Save Profile.</li>
                  <li>Check for error messages.</li>
                  <li>Refresh your profile page.</li>
                  <li>Reopen the public planner directory.</li>
                </ul>

              </Accordion.Body>

            </Accordion.Item>

          </Accordion>


          {/* SUBMIT SUPPORT REQUEST */}

          <div className="help-support-note mt-4">

            <h5>Still experiencing a problem?</h5>

            <p>
              If these troubleshooting instructions
              did not resolve your issue, submit a
              support request for additional assistance.
            </p>

            <Button
              className="support-submit-button"
              onClick={openSupportForm}
            >
              Submit a Support Request
            </Button>

          </div>

        </Modal.Body>

        <Modal.Footer>

          <Button
            variant="dark"
            onClick={closeGuide}
          >
            Close
          </Button>

        </Modal.Footer>

      </Modal>


      {/* =====================================
          SUPPORT REQUEST FORM POPUP
          ===================================== */}

      <SupportRequestForm
        show={showSupportForm}
        onHide={() => setShowSupportForm(false)}
      />

    </>
  );
}

export default HelpCenter;