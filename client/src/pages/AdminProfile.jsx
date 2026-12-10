import { useEffect, useState } from 'react';
import { Link } from 'react-router';

import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';
import API_BASE_URL, { secureFetch } from "../config/api";

function AdminProfile() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    businessName: '',
    email: '',
    phone: '',
    username: '',
    bio: '',
    specialties: '',
    serviceArea: '',
    state: '',
    city: '',
    county: '',
    zipCodes: '',
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] =
    useState('success');

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/admin/profile`,
          {
            credentials: 'include',
          }
        );

        if (!response.ok) {
          throw new Error(
            'Unable to load profile'
          );
        }

        const data =
          await response.json();

        setFormData({
          firstName: data.firstName || '',
          lastName: data.lastName || '',
          businessName:
            data.businessName || '',
          email: data.email || '',
          phone: data.phone || '',
          username: data.username || '',
          bio: data.bio || '',
          specialties:
            data.specialties || '',
          serviceArea:
            data.serviceArea || '',
          state: data.state || '',
          city: data.city || '',
          county: data.county || '',
          zipCodes:
            data.zipCodes || '',
        });
      } catch (error) {
        console.error(
          'Error loading admin profile:',
          error
        );

        setMessageType('danger');

        setMessage(
          'There was a problem loading your profile.'
        );
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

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

    setSaving(true);
    setMessage('');

    try {
      const response = await secureFetch(
        `${API_BASE_URL}/api/admin/profile`,
        {
          method: 'PUT',

          headers: {
            'Content-Type':
              'application/json',
          },

          credentials: 'include',

          body: JSON.stringify({
            firstName:
              formData.firstName,

            lastName:
              formData.lastName,

            businessName:
              formData.businessName,

            email:
              formData.email,

            phone:
              formData.phone,

            bio:
              formData.bio,

            specialties:
              formData.specialties,

            serviceArea:
              formData.serviceArea,

            state:
              formData.state,

            city:
              formData.city,

            county:
              formData.county,

            zipCodes:
              formData.zipCodes,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          'Unable to update profile'
        );
      }

      const updatedProfile =
        await response.json();

      setFormData({
        firstName:
          updatedProfile.firstName || '',

        lastName:
          updatedProfile.lastName || '',

        businessName:
          updatedProfile.businessName || '',

        email:
          updatedProfile.email || '',

        phone:
          updatedProfile.phone || '',

        username:
          updatedProfile.username || '',

        bio:
          updatedProfile.bio || '',

        specialties:
          updatedProfile.specialties || '',

        serviceArea:
          updatedProfile.serviceArea || '',

        state:
          updatedProfile.state || '',

        city:
          updatedProfile.city || '',

        county:
          updatedProfile.county || '',

        zipCodes:
          updatedProfile.zipCodes || '',
      });

      setMessageType('success');

      setMessage(
        'Your profile was updated successfully!'
      );
    } catch (error) {
      console.error(
        'Error updating profile:',
        error
      );

      setMessageType('danger');

      setMessage(
        'There was a problem updating your profile.'
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <Container className="py-5 text-center">

        <Spinner animation="border" />

        <p className="mt-2">
          Loading profile...
        </p>

      </Container>
    );
  }

  return (
    <section className="py-5">

      <Container>

        <div className="d-flex justify-content-between align-items-center mb-4">

          <div>

            <h1>
              Admin Profile
            </h1>

            <p className="mb-0">
              Manage your party planning
              profile and service locations.
            </p>

          </div>

          <Button
            as={Link}
            to="/admin"
            variant="outline-dark"
          >
            Back to Dashboard
          </Button>

        </div>

        {message && (
          <Alert variant={messageType}>
            {message}
          </Alert>
        )}

        <Card className="shadow-sm">

          <Card.Body className="p-4">

            <Form onSubmit={handleSubmit}>

              <h4 className="mb-3">
                Personal Information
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
                    />

                  </Form.Group>

                </Col>

              </Row>

              <Form.Group className="mb-4">

                <Form.Label>
                  Username
                </Form.Label>

                <Form.Control
                  type="text"
                  value={
                    formData.username
                  }
                  disabled
                />

              </Form.Group>

              <hr />

              <h4 className="mt-4 mb-3">
                Business Information
              </h4>

              <Form.Group className="mb-3">

                <Form.Label>
                  Business Name
                </Form.Label>

                <Form.Control
                  type="text"
                  name="businessName"
                  value={
                    formData.businessName
                  }
                  onChange={
                    handleChange
                  }
                />

              </Form.Group>

              <Form.Group className="mb-3">

                <Form.Label>
                  Specialties
                </Form.Label>

                <Form.Control
                  type="text"
                  name="specialties"
                  placeholder="Birthdays, Baby Showers, Graduations"
                  value={
                    formData.specialties
                  }
                  onChange={
                    handleChange
                  }
                />

              </Form.Group>

              <Form.Group className="mb-4">

                <Form.Label>
                  About You
                </Form.Label>

                <Form.Control
                  as="textarea"
                  rows={5}
                  name="bio"
                  value={formData.bio}
                  onChange={
                    handleChange
                  }
                />

              </Form.Group>

              <hr />

              <h4 className="mt-4 mb-3">
                Service Locations
              </h4>

              <Row>

                <Col md={6}>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      State
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="state"
                      placeholder="Georgia"
                      value={
                        formData.state
                      }
                      onChange={
                        handleChange
                      }
                    />

                  </Form.Group>

                </Col>

                <Col md={6}>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      City
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="city"
                      placeholder="Savannah"
                      value={
                        formData.city
                      }
                      onChange={
                        handleChange
                      }
                    />

                  </Form.Group>

                </Col>

              </Row>

              <Row>

                <Col md={6}>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      County
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="county"
                      placeholder="Chatham"
                      value={
                        formData.county
                      }
                      onChange={
                        handleChange
                      }
                    />

                  </Form.Group>

                </Col>

                <Col md={6}>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      ZIP Codes
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="zipCodes"
                      placeholder="31401, 31405, 31406"
                      value={
                        formData.zipCodes
                      }
                      onChange={
                        handleChange
                      }
                    />

                    <Form.Text className="text-muted">
                      Separate multiple ZIP
                      codes with commas.
                    </Form.Text>

                  </Form.Group>

                </Col>

              </Row>

              <Form.Group className="mb-4">

                <Form.Label>
                  Service Area Description
                </Form.Label>

                <Form.Control
                  type="text"
                  name="serviceArea"
                  placeholder="Savannah and surrounding coastal Georgia communities"
                  value={
                    formData.serviceArea
                  }
                  onChange={
                    handleChange
                  }
                />

              </Form.Group>

              <Button
                type="submit"
                variant="dark"
                disabled={saving}
              >
                {saving
                  ? 'Saving...'
                  : 'Save Profile'}
              </Button>

            </Form>

          </Card.Body>

        </Card>

      </Container>

    </section>
  );
}

export default AdminProfile;