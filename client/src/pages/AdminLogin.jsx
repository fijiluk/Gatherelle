import { useState } from 'react';
import { Link, useNavigate } from 'react-router';

import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import API_BASE_URL, { secureFetch } from "../config/api";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError('');
    setLoading(true);

    const loginData = new URLSearchParams();

    loginData.append('username', username);
    loginData.append('password', password);

    try {
      const response = await secureFetch(
        `${API_BASE_URL}/api/auth/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type':
              'application/x-www-form-urlencoded',
          },
          credentials: 'include',
          body: loginData,
        }
      );

      if (!response.ok) {
        throw new Error('Invalid username or password');
      }

      navigate('/admin');
    } catch (error) {
      console.error('Login error:', error);

      setError(
        'Invalid username or password. Please try again.'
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
          style={{ width: '28rem' }}
        >
          <Card.Body className="p-4">

            <Card.Title className="text-center mb-4">
              Gatherelle Admin Login
            </Card.Title>

            {error && (
              <Alert variant="danger">
                {error}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>

              <Form.Group className="mb-3">
                <Form.Label>
                  Username
                </Form.Label>

                <Form.Control
                  type="text"
                  placeholder="Enter username"
                  value={username}
                  onChange={(event) =>
                    setUsername(event.target.value)
                  }
                  required
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>
                  Password
                </Form.Label>

                <Form.Control
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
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
                  ? 'Logging In...'
                  : 'Log In'}

                <div className="text-center mt-4">
                    <span>
                        Need an admin account?{' '}
                    </span>

                    <Link to="/admin/signup">
                        Sign Up
                    </Link>
                </div>
              </Button>

            </Form>

          </Card.Body>
        </Card>
      </div>
    </Container>
  );
}

export default AdminLogin;