import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';
import Badge from 'react-bootstrap/Badge';
import API_BASE_URL from "../config/api";

function InquiryDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [inquiry, setInquiry] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState('');

  useEffect(() => {
    async function loadInquiry() {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/admin/inquiries/${id}`,
          {
            credentials: 'include',
          }
        );

        if (!response.ok) {
          throw new Error(
            'Unable to load inquiry'
          );
        }

        const data = await response.json();

        setInquiry(data);
      } catch (error) {
        console.error(
          'Error loading inquiry:',
          error
        );

        setError(
          'There was a problem loading this inquiry.'
        );
      } finally {
        setLoading(false);
      }
    }

    loadInquiry();
  }, [id]);

  function getStatusClass(status) {
    if (!status) {
      return 'status-default';
    }

    return `status-${status
      .toLowerCase()
      .replaceAll(' ', '-')}`;
  }

  if (loading) {
    return (
      <Container className="py-5">
        <div className="text-center">

          <Spinner animation="border" />

          <p className="mt-3">
            Loading inquiry details...
          </p>

        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">

        <Alert variant="danger">
          {error}
        </Alert>

        <Button
          variant="outline-dark"
          onClick={() =>
            navigate('/admin')
          }
        >
          Back to Dashboard
        </Button>

      </Container>
    );
  }

  if (!inquiry) {
    return null;
  }

  return (
    <section className="py-5">

      <Container>

        {/* HEADER */}

        <div className="inquiry-details-header mb-4">

          <div>

            <p className="gatherelle-eyebrow mb-1">
              Client Inquiry
            </p>

            <h1 className="gatherelle-page-title mb-2">
              {inquiry.firstName}{' '}
              {inquiry.lastName}
            </h1>

            <p className="text-muted mb-0">
              Review the client's contact
              information and event details.
            </p>

          </div>

          <div className="inquiry-header-actions">

            <Badge
              bg=""
              className={`inquiry-status-badge ${getStatusClass(
                inquiry.status
              )}`}
            >
              {inquiry.status}
            </Badge>

            <Button
              variant="outline-dark"
              onClick={() =>
                navigate('/admin')
              }
            >
              Back to Dashboard
            </Button>

          </div>

        </div>


        <Row className="g-4">

          {/* CLIENT INFORMATION */}

          <Col lg={5}>

            <Card className="h-100 inquiry-detail-card">

              <Card.Body className="p-4">

                <div className="inquiry-section-heading">

                  <div className="inquiry-section-icon">
                    ♡
                  </div>

                  <div>

                    <small>
                      CLIENT
                    </small>

                    <h3>
                      Contact Information
                    </h3>

                  </div>

                </div>


                <div className="inquiry-detail-row">

                  <span>
                    Name
                  </span>

                  <strong>
                    {inquiry.firstName}{' '}
                    {inquiry.lastName}
                  </strong>

                </div>


                <div className="inquiry-detail-row">

                  <span>
                    Email
                  </span>

                  <strong>
                    {inquiry.email}
                  </strong>

                </div>


                <div className="inquiry-detail-row">

                  <span>
                    Phone
                  </span>

                  <strong>
                    {inquiry.phone}
                  </strong>

                </div>


                <div className="inquiry-detail-row">

                  <span>
                    Inquiry Status
                  </span>

                  <Badge
                    bg=""
                    className={
                      getStatusClass(
                        inquiry.status
                      )
                    }
                  >
                    {inquiry.status}
                  </Badge>

                </div>

              </Card.Body>

            </Card>

          </Col>


          {/* EVENT INFORMATION */}

          <Col lg={7}>

            <Card className="h-100 inquiry-detail-card">

              <Card.Body className="p-4">

                <div className="inquiry-section-heading">

                  <div className="inquiry-section-icon">
                    ✦
                  </div>

                  <div>

                    <small>
                      EVENT
                    </small>

                    <h3>
                      Event Overview
                    </h3>

                  </div>

                </div>


                <Row>

                  <Col md={6}>

                    <div className="inquiry-info-box">

                      <span>
                        Event Type
                      </span>

                      <strong>
                        {inquiry.eventType}
                      </strong>

                    </div>

                  </Col>


                  <Col md={6}>

                    <div className="inquiry-info-box">

                      <span>
                        Event Date
                      </span>

                      <strong>
                        {inquiry.eventDate}
                      </strong>

                    </div>

                  </Col>


                  <Col md={6}>

                    <div className="inquiry-info-box">

                      <span>
                        Guest Count
                      </span>

                      <strong>
                        {inquiry.guestCount}
                      </strong>

                    </div>

                  </Col>


                  <Col md={6}>

                    <div className="inquiry-info-box">

                      <span>
                        Budget Range
                      </span>

                      <strong>
                        {inquiry.budgetRange}
                      </strong>

                    </div>

                  </Col>

                </Row>


                <div className="inquiry-info-box mb-0">

                  <span>
                    Event Location
                  </span>

                  <strong>
                    {inquiry.location}
                  </strong>

                </div>

              </Card.Body>

            </Card>

          </Col>


          {/* MESSAGE */}

          <Col xs={12}>

            <Card className="inquiry-detail-card">

              <Card.Body className="p-4">

                <div className="inquiry-section-heading">

                  <div className="inquiry-section-icon">
                    ✎
                  </div>

                  <div>

                    <small>
                      MESSAGE
                    </small>

                    <h3>
                      Client's Event Details
                    </h3>

                  </div>

                </div>


                <div className="inquiry-message-box">

                  {inquiry.details ? (

                    <p className="mb-0">
                      {inquiry.details}
                    </p>

                  ) : (

                    <p className="text-muted mb-0">
                      No additional details were
                      provided.
                    </p>

                  )}

                </div>

              </Card.Body>

            </Card>

          </Col>

        </Row>


        <div className="mt-4">

          <Button
            variant="outline-dark"
            onClick={() =>
              navigate('/admin')
            }
          >
            ← Back to Dashboard
          </Button>

        </div>

      </Container>

    </section>
  );
}

export default InquiryDetails;