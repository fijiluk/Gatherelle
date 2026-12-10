import { useState } from 'react';

import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Spinner from 'react-bootstrap/Spinner';
import API_BASE_URL, { secureFetch } from "../config/api";

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  userType: '',
  category: '',
  subject: '',
  description: '',
};

function SupportRequestForm({ show, onHide }) {

  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);

  const categories = [
    'Account and Login',
    'Planner Profile',
    'Event Inquiry',
    'Website Issue',
    'General Question',
    'Other',
  ];


  // Update form fields

  function handleChange(event) {

    const { name, value } = event.target;

    setFormData(previous => ({
      ...previous,
      [name]: value,
    }));

    setError('');
  }


  // Close and reset the form

  function handleClose() {

    if (loading) {
      return;
    }

    setFormData(initialForm);
    setError('');
    setSuccess(null);

    onHide();
  }


  // Submit support request

  async function handleSubmit(event) {

    event.preventDefault();

    if (loading) {
      return;
    }

    setLoading(true);
    setError('');
    setSuccess(null);

    try {

      const response = await secureFetch(
        `${API_BASE_URL}/api/support`,
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify(formData),
        }
      );

      const data = await response
        .json()
        .catch(() => ({}));

      if (!response.ok) {

        throw new Error(
          data.message ||
          'Unable to submit your support request.'
        );
      }

      setSuccess(data);
      setFormData(initialForm);

    } catch (error) {

      setError(
        error.message === 'Failed to fetch'
          ? 'Unable to connect to Gatherelle. Please try again.'
          : error.message
      );

    } finally {

      setLoading(false);
    }
  }


  return (

    <Modal
      show={show}
      onHide={handleClose}
      centered
      scrollable
      size="lg"
      className="help-modal support-request-modal"
      backdrop={loading ? 'static' : true}
      keyboard={!loading}
      aria-labelledby="support-request-title"
    >

      <Modal.Header closeButton={!loading}>

        <Modal.Title id="support-request-title">

          Submit a Support Request

        </Modal.Title>

      </Modal.Header>


      <Modal.Body>

        {success ? (

          <div
            className="support-success text-center"
            role="status"
          >

            <div className="support-success-icon">
              ✓
            </div>

            <h3>Request Submitted!</h3>

            <p>
              Thank you for contacting Gatherelle.
              Your support request has been received.
            </p>

            {success.ticketNumber && (

              <div className="support-ticket-box">

                <small>Your Ticket Number</small>

                <h5>{success.ticketNumber}</h5>

              </div>

            )}

            <p className="mt-3">

              Status:
              <span className="support-open-status">
                {success.status}
              </span>

            </p>

            <p className="text-muted mb-0">
              Please keep your ticket number
              for future reference.
            </p>

          </div>

        ) : (

          <>

            <p className="support-form-intro">

              Tell us about the problem you are
              experiencing so we can help.

            </p>


            {error && (

              <Alert variant="danger">

                {error}

              </Alert>

            )}


            <Form
              id="support-request-form"
              onSubmit={handleSubmit}
            >

              <fieldset disabled={loading}>

                <Row className="g-3">

                  {/* FIRST NAME */}

                  <Col md={6}>

                    <Form.Group controlId="supportFirstName">

                      <Form.Label>
                        First Name *
                      </Form.Label>

                      <Form.Control
                        type="text"
                        name="firstName"
                        placeholder="First name"
                        value={formData.firstName}
                        onChange={handleChange}
                        maxLength={100}
                        required
                      />

                    </Form.Group>

                  </Col>


                  {/* LAST NAME */}

                  <Col md={6}>

                    <Form.Group controlId="supportLastName">

                      <Form.Label>
                        Last Name *
                      </Form.Label>

                      <Form.Control
                        type="text"
                        name="lastName"
                        placeholder="Last name"
                        value={formData.lastName}
                        onChange={handleChange}
                        maxLength={100}
                        required
                      />

                    </Form.Group>

                  </Col>


                  {/* EMAIL */}

                  <Col xs={12}>

                    <Form.Group controlId="supportEmail">

                      <Form.Label>
                        Email Address *
                      </Form.Label>

                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        maxLength={254}
                        required
                      />

                    </Form.Group>

                  </Col>


                  {/* USER TYPE */}

                  <Col md={6}>

                    <Form.Group controlId="supportUserType">

                      <Form.Label>
                        I am a... *
                      </Form.Label>

                      <Form.Select
                        name="userType"
                        value={formData.userType}
                        onChange={handleChange}
                        required
                      >

                        <option value="">
                          Select user type
                        </option>

                        <option value="Client">
                          Client
                        </option>

                        <option value="Planner">
                          Planner
                        </option>

                        <option value="Other">
                          Other
                        </option>

                      </Form.Select>

                    </Form.Group>

                  </Col>


                  {/* PROBLEM CATEGORY */}

                  <Col md={6}>

                    <Form.Group controlId="supportCategory">

                      <Form.Label>
                        Problem Category *
                      </Form.Label>

                      <Form.Select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                      >

                        <option value="">
                          Select a category
                        </option>

                        {categories.map(category => (

                          <option
                            key={category}
                            value={category}
                          >

                            {category}

                          </option>

                        ))}

                      </Form.Select>

                    </Form.Group>

                  </Col>


                  {/* SUBJECT */}

                  <Col xs={12}>

                    <Form.Group controlId="supportSubject">

                      <Form.Label>
                        Subject *
                      </Form.Label>

                      <Form.Control
                        type="text"
                        name="subject"
                        placeholder="Brief summary of your issue"
                        value={formData.subject}
                        onChange={handleChange}
                        maxLength={200}
                        required
                      />

                    </Form.Group>

                  </Col>


                  {/* DESCRIPTION */}

                  <Col xs={12}>

                    <Form.Group controlId="supportDescription">

                      <Form.Label>
                        Description *
                      </Form.Label>

                      <Form.Control
                        as="textarea"
                        rows={5}
                        name="description"
                        placeholder="Describe the problem you are experiencing..."
                        value={formData.description}
                        onChange={handleChange}
                        maxLength={4000}
                        required
                      />

                      <Form.Text className="text-muted">

                        {formData.description.length}/4000 characters

                      </Form.Text>

                    </Form.Group>

                  </Col>

                </Row>

              </fieldset>


              <div className="support-security-note mt-4">

                <strong>Privacy Reminder</strong>

                <p className="mb-0">

                  Please do not include passwords,
                  financial information, or other
                  sensitive personal information
                  in your support request.

                </p>

              </div>

            </Form>

          </>

        )}

      </Modal.Body>


      <Modal.Footer>

        {success ? (

          <Button
            variant="dark"
            onClick={handleClose}
          >
            Done
          </Button>

        ) : (

          <>

            <Button
              variant="outline-dark"
              onClick={handleClose}
              disabled={loading}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              form="support-request-form"
              className="support-submit-button"
              disabled={loading}
            >

              {loading ? (

                <>

                  <Spinner
                    animation="border"
                    size="sm"
                    className="me-2"
                  />

                  Submitting...

                </>

              ) : (

                'Submit Support Request'

              )}

            </Button>

          </>

        )}

      </Modal.Footer>

    </Modal>

  );
}

export default SupportRequestForm;