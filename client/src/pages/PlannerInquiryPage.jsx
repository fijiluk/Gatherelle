import { useEffect, useState } from 'react';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';
import API_BASE_URL from "../config/api";

import InquiryForm
  from '../components/InquiryForm.jsx';

function PlannerInquiryPage() {
  const [planners, setPlanners] =
    useState([]);

  const [locationSearch, setLocationSearch] =
    useState('');

  const [selectedPlanner, setSelectedPlanner] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState('');

  useEffect(() => {
    async function loadPlanners() {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/admins`
        );

        if (!response.ok) {
          throw new Error(
            'Unable to load planners'
          );
        }

        const data =
          await response.json();

        setPlanners(data);
      } catch (error) {
        console.error(
          'Error loading planners:',
          error
        );

        setError(
          'There was a problem loading the party planners.'
        );
      } finally {
        setLoading(false);
      }
    }

    loadPlanners();
  }, []);


  const filteredPlanners =
    planners.filter((planner) => {

      const search =
        locationSearch
          .toLowerCase()
          .trim();

      if (!search) {
        return true;
      }

      const state =
        planner.state
          ?.toLowerCase() || '';

      const city =
        planner.city
          ?.toLowerCase() || '';

      const county =
        planner.county
          ?.toLowerCase() || '';

      const zipCodes =
        planner.zipCodes
          ?.toLowerCase() || '';

      const serviceArea =
        planner.serviceArea
          ?.toLowerCase() || '';

      return (
        state.includes(search) ||
        city.includes(search) ||
        county.includes(search) ||
        zipCodes.includes(search) ||
        serviceArea.includes(search)
      );
    });


  function selectPlanner(planner) {
    setSelectedPlanner(planner);

    setTimeout(() => {
      document
        .getElementById(
          'inquiry-form-section'
        )
        ?.scrollIntoView({
          behavior: 'smooth',
        });
    }, 100);
  }


  function clearSearch() {
    setLocationSearch('');
  }


  return (
    <>

      <section className="gatherelle-soft-section py-5">

        <Container>

          <div className="text-center">

            <p className="gatherelle-eyebrow">
              Your celebration starts here
            </p>

            <h1 className="gatherelle-page-title">
              Find Your Party Planner
            </h1>

            <div className="gatherelle-divider" />

            <p className="gatherelle-subtitle">
              Find a planner in your area,
              choose who you would like to work
              with, and send your event inquiry.
            </p>

          </div>

        </Container>

      </section>


      <section className="py-5">

        <Container>

          <Row className="justify-content-center mb-5">

            <Col lg={8}>

              <Card className="gatherelle-search-card">

                <Card.Body className="p-4">

                  <Form.Group>

                    <Form.Label>
                      Where will your event
                      take place?
                    </Form.Label>

                    <Form.Control
                      type="text"
                      placeholder="Enter city, county, state, or ZIP code"
                      value={locationSearch}
                      onChange={(event) =>
                        setLocationSearch(
                          event.target.value
                        )
                      }
                    />

                    <Form.Text className="text-muted">
                      Examples: Savannah,
                      Chatham, Georgia, or 31401
                    </Form.Text>

                  </Form.Group>


                  {locationSearch && (

                    <Button
                      type="button"
                      variant="outline-dark"
                      size="sm"
                      className="mt-3"
                      onClick={clearSearch}
                    >
                      Clear Search
                    </Button>

                  )}

                </Card.Body>

              </Card>

            </Col>

          </Row>


          {error && (
            <Alert variant="danger">
              {error}
            </Alert>
          )}


          {loading ? (

            <div className="text-center">

              <Spinner animation="border" />

              <p className="mt-2">
                Loading party planners...
              </p>

            </div>

          ) : filteredPlanners.length === 0 ? (

            <Alert variant="info">
              No party planners currently
              match that location.
            </Alert>

          ) : (

            <>

              <p className="text-muted mb-3">
                {filteredPlanners.length}{' '}
                planner
                {filteredPlanners.length !== 1
                  ? 's'
                  : ''}{' '}
                found
              </p>


              <Row className="g-4">

                {filteredPlanners.map(
                  (planner) => {

                    const isSelected =
                      selectedPlanner?.id ===
                      planner.id;

                    return (

                      <Col
                        md={6}
                        lg={4}
                        key={planner.id}
                      >

                        <Card
                          className={
                            isSelected
                              ? 'h-100 planner-card selected-planner-card'
                              : 'h-100 planner-card'
                          }
                        >

                          <Card.Body className="d-flex flex-column">

                            <div className="planner-avatar mb-3">

                              {planner.firstName
                                ?.charAt(0)
                                .toUpperCase()}

                              {planner.lastName
                                ?.charAt(0)
                                .toUpperCase()}

                            </div>


                            <Card.Title>

                              {planner.firstName}{' '}
                              {planner.lastName}

                            </Card.Title>


                            {planner.businessName && (

                              <Card.Subtitle className="mb-3 text-muted">

                                {
                                  planner.businessName
                                }

                              </Card.Subtitle>

                            )}


                            {(planner.city ||
                              planner.state) && (

                              <p>

                                <strong>
                                  Location:
                                </strong>

                                <br />

                                {planner.city}

                                {planner.city &&
                                planner.state
                                  ? ', '
                                  : ''}

                                {planner.state}

                              </p>

                            )}


                            {planner.county && (

                              <p>

                                <strong>
                                  County:
                                </strong>

                                <br />

                                {planner.county}

                              </p>

                            )}


                            {planner.zipCodes && (

                              <p>

                                <strong>
                                  ZIP Codes Served:
                                </strong>

                                <br />

                                {planner.zipCodes}

                              </p>

                            )}


                            {planner.specialties && (

                              <p>

                                <strong>
                                  Specialties:
                                </strong>

                                <br />

                                {
                                  planner.specialties
                                }

                              </p>

                            )}


                            {planner.bio && (

                              <p>

                                <strong>
                                  About:
                                </strong>

                                <br />

                                {planner.bio}

                              </p>

                            )}


                            <div className="mt-auto pt-3">

                              <Button
                                type="button"
                                variant={
                                  isSelected
                                    ? 'outline-dark'
                                    : 'dark'
                                }
                                className="w-100"
                                onClick={() =>
                                  selectPlanner(
                                    planner
                                  )
                                }
                              >

                                {isSelected
                                  ? 'Planner Selected'
                                  : 'Work With This Planner'}

                              </Button>

                            </div>

                          </Card.Body>

                        </Card>

                      </Col>

                    );
                  }
                )}

              </Row>

            </>

          )}

        </Container>

      </section>


      {selectedPlanner && (

        <section
          id="inquiry-form-section"
          className="gatherelle-inquiry-section py-5"
        >

          <Container>

            <div className="text-center mb-4">

              <p className="gatherelle-eyebrow">
                You've chosen your planner
              </p>

              <h2 className="gatherelle-page-title">
                Send an Inquiry to{' '}
                {selectedPlanner.firstName}
              </h2>

            </div>


            <InquiryForm
              selectedAdminId={
                selectedPlanner.id
              }
              selectedPlanner={
                selectedPlanner
              }
            />

          </Container>

        </section>

      )}

    </>
  );
}

export default PlannerInquiryPage;