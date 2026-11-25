import { useEffect, useState } from 'react';
import { Navigate } from 'react-router';

import Container from 'react-bootstrap/Container';
import Spinner from 'react-bootstrap/Spinner';

function ProtectedRoute({ children }) {
  const [authenticated, setAuthenticated] = useState(null);

  useEffect(() => {
    async function checkAuthentication() {
      try {
        const response = await fetch(
          'http://localhost:8080/api/auth/status',
          {
            credentials: 'include',
          }
        );

        if (!response.ok) {
          setAuthenticated(false);
          return;
        }

        const data = await response.json();

        setAuthenticated(data.authenticated);
      } catch (error) {
        console.error(
          'Authentication check failed:',
          error
        );

        setAuthenticated(false);
      }
    }

    checkAuthentication();
  }, []);

  if (authenticated === null) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" />

        <p className="mt-2">
          Checking login...
        </p>
      </Container>
    );
  }

  if (!authenticated) {
    return (
      <Navigate
        to="/admin/login"
        replace
      />
    );
  }

  return children;
}

export default ProtectedRoute;