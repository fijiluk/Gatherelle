import { useState } from 'react';
import { Link, useNavigate } from 'react-router';

import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import API_BASE_URL, { secureFetch } from "../config/api";

function AdminSignup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError('');
    setSuccess('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (formData.password.length < 8) {
      setError(
        'Password must be at least 8 characters long.'
      );
      return;
    }

    setLoading(true);

    try {
      const response = await secureFetch(
        `${API_BASE_URL}/api/auth/signup`,
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            username: formData.username,
            password: formData.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || 'Unable to create admin account.'
        );
      }

      setSuccess(
        'Admin account created successfully.'
      );

      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        username: '',
        password: '',
        confirmPassword: '',
      });

      setTimeout(() => {
        navigate('/admin/login');
      }, 1500);

    } catch (error) {
      console.error('Signup error:', error);

      setError(
        error.message ||
        'There was a problem creating the account.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container className="py-5">

      <div className="d-flex justify-content-center">

        <Card
          className="shadow-sm"
          style={{ width: '32rem' }}
        >

          <Card.Body className="p-4">

            <Card.Title className="text-center mb-2">
              Create Admin Account
            </Card.Title>

            <p className="text-center text-muted mb-4">
              Create an account to manage Gatherelle
              client inquiries.
            </p>

            {error && (
              <Alert variant="danger">
                {error}
              </Alert>
            )}

            {success && (
              <Alert variant="success">
                {success}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>

              <div className="row">

                <div className="col-md-6">
                  <Form.Group className="mb-3">

                    <Form.Label>
                      First Name
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />

                  </Form.Group>
                </div>

                <div className="col-md-6">
                  <Form.Group className="mb-3">

                    <Form.Label>
                      Last Name
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />

                  </Form.Group>
                </div>

              </div>

              <Form.Group className="mb-3">

                <Form.Label>
                  Email
                </Form.Label>

                <Form.Control
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

              </Form.Group>

              <Form.Group className="mb-3">

                <Form.Label>
                  Username
                </Form.Label>

                <Form.Control
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />

              </Form.Group>

              <Form.Group className="mb-3">

                <Form.Label>
                  Password
                </Form.Label>

                <Form.Control
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <Form.Text className="text-muted">
                  Password must be at least 8 characters.
                </Form.Text>

              </Form.Group>

              <Form.Group className="mb-4">

                <Form.Label>
                  Confirm Password
                </Form.Label>

                <Form.Control
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />

              </Form.Group>

              <Button
                type="submit"
                variant="dark"
                className="w-100"
                disabled={loading}
              >
                {loading
                  ? 'Creating Account...'
                  : 'Create Account'}
              </Button>

            </Form>

            <div className="text-center mt-4">

              <span>
                Already have an admin account?{' '}
              </span>

              <Link to="/admin/login">
                Log In
              </Link>

            </div>

          </Card.Body>

        </Card>

      </div>

    </Container>
  );
}

export default AdminSignup;