import { useState } from 'react';

import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Alert from 'react-bootstrap/Alert';
import Card from 'react-bootstrap/Card';
import API_BASE_URL, { secureFetch } from "../config/api";

function InquiryForm({
  selectedAdminId,
  selectedPlanner,
}) {
  const [formData, setFormData] =
    useState({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      eventType: '',
      eventDate: '',
      guestCount: '',
      budgetRange: '',
      location: '',
      details: '',
    });

  const [message, setMessage] =
    useState('');

  const [messageType, setMessageType] =
    useState('success');

  const [submitting, setSubmitting] =
    useState(false);


  function handleChange(event) {
    const { name, value } =
      event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }


  async function handleSubmit(event) {
    event.preventDefault();

    setMessage('');
    setSubmitting(true);

    try {
      const response = await secureFetch(
        `${API_BASE_URL}/api/inquiries`,
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json',
          },

          body: JSON.stringify({
            ...formData,

            guestCount:
              Number(formData.guestCount),

            adminId:
              Number(selectedAdminId),
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          'Unable to submit inquiry'
        );
      }

      setMessageType('success');

      setMessage(
        `Your inquiry was sent to ${selectedPlanner.firstName} successfully!`
      );

      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        eventType: '',
        eventDate: '',
        guestCount: '',
        budgetRange: '',
        location: '',
        details: '',
      });

    } catch (error) {
      console.error(
        'Error submitting inquiry:',
        error
      );

      setMessageType('danger');

      setMessage(
        'There was a problem submitting your inquiry. Please try again.'
      );

    } finally {
      setSubmitting(false);
    }
  }


  return (
    <Row className="justify-content-center">

      <Col lg={9}>

        <Card className="gatherelle-inquiry-card">

          <Card.Body className="p-4 p-md-5">

            <div className="selected-planner-banner mb-4">

              <div className="planner-avatar">

                {selectedPlanner.firstName
                  ?.charAt(0)
                  .toUpperCase()}

                {selectedPlanner.lastName
                  ?.charAt(0)
                  .toUpperCase()}

              </div>


              <div>

                <small>
                  YOUR SELECTED PLANNER
                </small>

                <h5 className="mb-0">
                  {selectedPlanner.firstName}{' '}
                  {selectedPlanner.lastName}
                </h5>

                {selectedPlanner.businessName && (

                  <span>
                    {
                      selectedPlanner.businessName
                    }
                  </span>

                )}

              </div>

            </div>


            {message && (

              <Alert variant={messageType}>
                {message}
              </Alert>

            )}


            <Form onSubmit={handleSubmit}>

              <h4 className="mb-3">
                Your Information
              </h4>


              <Row>

                <Col md={6}>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      First Name
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="firstName"
                      value={
                        formData.firstName
                      }
                      onChange={
                        handleChange
                      }
                      required
                    />

                  </Form.Group>

                </Col>


                <Col md={6}>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      Last Name
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="lastName"
                      value={
                        formData.lastName
                      }
                      onChange={
                        handleChange
                      }
                      required
                    />

                  </Form.Group>

                </Col>

              </Row>


              <Row>

                <Col md={6}>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      Email
                    </Form.Label>

                    <Form.Control
                      type="email"
                      name="email"
                      value={
                        formData.email
                      }
                      onChange={
                        handleChange
                      }
                      required
                    />

                  </Form.Group>

                </Col>


                <Col md={6}>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      Phone
                    </Form.Label>

                    <Form.Control
                      type="tel"
                      name="phone"
                      value={
                        formData.phone
                      }
                      onChange={
                        handleChange
                      }
                      required
                    />

                  </Form.Group>

                </Col>

              </Row>


              <hr className="my-4" />


              <h4 className="mb-3">
                Event Information
              </h4>


              <Row>

                <Col md={6}>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      Event Type
                    </Form.Label>

                    <Form.Select
                      name="eventType"
                      value={
                        formData.eventType
                      }
                      onChange={
                        handleChange
                      }
                      required
                    >

                      <option value="">
                        Select event type
                      </option>

                      <option value="Birthday">
                        Birthday
                      </option>

                      <option value="Graduation">
                        Graduation
                      </option>

                      <option value="Baby Shower">
                        Baby Shower
                      </option>

                      <option value="Anniversary">
                        Anniversary
                      </option>

                      <option value="Other">
                        Other
                      </option>

                    </Form.Select>

                  </Form.Group>

                </Col>


                <Col md={6}>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      Event Date
                    </Form.Label>

                    <Form.Control
                      type="date"
                      name="eventDate"
                      value={
                        formData.eventDate
                      }
                      onChange={
                        handleChange
                      }
                      required
                    />

                  </Form.Group>

                </Col>

              </Row>


              <Row>

                <Col md={6}>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      Guest Count
                    </Form.Label>

                    <Form.Control
                      type="number"
                      min="1"
                      name="guestCount"
                      value={
                        formData.guestCount
                      }
                      onChange={
                        handleChange
                      }
                      required
                    />

                  </Form.Group>

                </Col>


                <Col md={6}>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      Budget Range
                    </Form.Label>

                    <Form.Select
                      name="budgetRange"
                      value={
                        formData.budgetRange
                      }
                      onChange={
                        handleChange
                      }
                      required
                    >

                      <option value="">
                        Select budget
                      </option>

                      <option value="Under $1,000">
                        Under $1,000
                      </option>

                      <option value="$1,000-$2,500">
                        $1,000-$2,500
                      </option>

                      <option value="$2,500-$5,000">
                        $2,500-$5,000
                      </option>

                      <option value="$5,000+">
                        $5,000+
                      </option>

                    </Form.Select>

                  </Form.Group>

                </Col>

              </Row>


              <Form.Group className="mb-3">

                <Form.Label>
                  Event Location
                </Form.Label>

                <Form.Control
                  type="text"
                  name="location"
                  placeholder="Example: Savannah, GA"
                  value={
                    formData.location
                  }
                  onChange={
                    handleChange
                  }
                  required
                />

              </Form.Group>


              <Form.Group className="mb-4">

                <Form.Label>
                  Tell Us About Your Event
                </Form.Label>

                <Form.Control
                  as="textarea"
                  rows={5}
                  name="details"
                  placeholder="Tell your planner what you have in mind..."
                  value={
                    formData.details
                  }
                  onChange={
                    handleChange
                  }
                  required
                />

              </Form.Group>


              <Button
                type="submit"
                variant="dark"
                size="lg"
                className="w-100"
                disabled={submitting}
              >

                {submitting
                  ? 'Sending Inquiry...'
                  : `Send Inquiry to ${selectedPlanner.firstName}`}

              </Button>

            </Form>

          </Card.Body>

        </Card>

      </Col>

    </Row>
  );
}

export default InquiryForm;