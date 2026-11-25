import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Table from 'react-bootstrap/Table';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';

function AdminDashboard() {
  const navigate = useNavigate();

  const [inquiries, setInquiries] =
    useState([]);

  const [profile, setProfile] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState('');

  const [search, setSearch] =
    useState('');

  const [statusFilter, setStatusFilter] =
    useState('All');

  const [sortOption, setSortOption] =
    useState('newest');


  useEffect(() => {
    loadDashboard();
  }, []);


  async function loadDashboard() {
    try {
      const [
        inquiryResponse,
        profileResponse,
      ] = await Promise.all([
        fetch(
          'http://localhost:8080/api/admin/inquiries',
          {
            credentials: 'include',
          }
        ),

        fetch(
          'http://localhost:8080/api/admin/profile',
          {
            credentials: 'include',
          }
        ),
      ]);


      if (
        !inquiryResponse.ok ||
        !profileResponse.ok
      ) {
        throw new Error(
          'Unable to load dashboard'
        );
      }


      const inquiryData =
        await inquiryResponse.json();

      const profileData =
        await profileResponse.json();


      setInquiries(inquiryData);

      setProfile(profileData);

    } catch (error) {
      console.error(
        'Dashboard error:',
        error
      );

      setError(
        'There was a problem loading the dashboard.'
      );

    } finally {
      setLoading(false);
    }
  }


  async function updateStatus(
    inquiryId,
    newStatus
  ) {
    try {
      const response = await fetch(
        `http://localhost:8080/api/admin/inquiries/${inquiryId}/status`,
        {
          method: 'PUT',

          credentials: 'include',

          headers: {
            'Content-Type':
              'application/json',
          },

          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );


      if (!response.ok) {
        throw new Error(
          'Unable to update status'
        );
      }


      const updatedInquiry =
        await response.json();


      setInquiries((current) =>
        current.map((inquiry) =>
          inquiry.id === inquiryId
            ? updatedInquiry
            : inquiry
        )
      );

    } catch (error) {
      console.error(
        'Status update error:',
        error
      );

      alert(
        'There was a problem updating the inquiry status.'
      );
    }
  }


  async function logout() {
    try {
      await fetch(
        'http://localhost:8080/api/auth/logout',
        {
          method: 'POST',
          credentials: 'include',
        }
      );

      navigate('/admin/login');

    } catch (error) {
      console.error(
        'Logout error:',
        error
      );
    }
  }


  const totalInquiries =
    inquiries.length;

  const newInquiries =
    inquiries.filter(
      (inquiry) =>
        inquiry.status === 'New'
    ).length;

  const bookedInquiries =
    inquiries.filter(
      (inquiry) =>
        inquiry.status === 'Booked'
    ).length;

  const completedInquiries =
    inquiries.filter(
      (inquiry) =>
        inquiry.status === 'Completed'
    ).length;


  const filteredInquiries =
    inquiries
      .filter((inquiry) => {

        const searchText =
          search
            .toLowerCase()
            .trim();

        const matchesSearch =
          !searchText ||
          inquiry.firstName
            ?.toLowerCase()
            .includes(searchText) ||
          inquiry.lastName
            ?.toLowerCase()
            .includes(searchText) ||
          inquiry.email
            ?.toLowerCase()
            .includes(searchText) ||
          inquiry.eventType
            ?.toLowerCase()
            .includes(searchText);


        const matchesStatus =
          statusFilter === 'All' ||
          inquiry.status ===
            statusFilter;


        return (
          matchesSearch &&
          matchesStatus
        );
      })
      .sort((a, b) => {

        if (sortOption === 'oldest') {
          return a.id - b.id;
        }

        if (sortOption === 'eventDate') {
          return new Date(a.eventDate) -
            new Date(b.eventDate);
        }

        if (sortOption === 'name') {
          return (
            a.lastName || ''
          ).localeCompare(
            b.lastName || ''
          );
        }

        return b.id - a.id;
      });


  if (loading) {
    return (
      <Container className="py-5 text-center">

        <Spinner animation="border" />

        <p className="mt-3">
          Loading dashboard...
        </p>

      </Container>
    );
  }


  return (
    <section className="py-5">

      <Container>

        {error && (

          <Alert variant="danger">
            {error}
          </Alert>

        )}


        <div className="dashboard-welcome mb-4">

          <Row className="align-items-center">

            <Col>

              <p className="gatherelle-eyebrow mb-1">
                Planner Dashboard
              </p>

              <h1 className="mb-2">
                Welcome,{' '}
                {profile?.firstName ||
                  'Admin'}
              </h1>


              {profile?.businessName && (

                <h5 className="mb-2">
                  {
                    profile.businessName
                  }
                </h5>

              )}


              {profile?.serviceArea && (

                <p className="mb-1">
                  <strong>
                    Service Area:
                  </strong>{' '}
                  {
                    profile.serviceArea
                  }
                </p>

              )}


              {profile?.specialties && (

                <p className="mb-0">
                  <strong>
                    Specialties:
                  </strong>{' '}
                  {
                    profile.specialties
                  }
                </p>

              )}

            </Col>


            <Col
              xs="auto"
              className="d-flex gap-2 mt-3 mt-md-0"
            >

              <Button
                variant="outline-dark"
                onClick={() =>
                  navigate(
                    '/admin/profile'
                  )
                }
              >
                Profile
              </Button>

              <Button
                variant="outline-danger"
                onClick={logout}
              >
                Logout
              </Button>

            </Col>

          </Row>

        </div>


        {/* SUMMARY CARDS */}

        <Row className="g-4 mb-5">

          <Col sm={6} lg={3}>

            <Card
              className="
                h-100
                dashboard-summary-card
                dashboard-total
              "
            >

              <Card.Body>

                <p className="text-muted mb-1">
                  Total Inquiries
                </p>

                <div className="dashboard-number">
                  {totalInquiries}
                </div>

              </Card.Body>

            </Card>

          </Col>


          <Col sm={6} lg={3}>

            <Card
              className="
                h-100
                dashboard-summary-card
                dashboard-new
              "
            >

              <Card.Body>

                <p className="text-muted mb-1">
                  New
                </p>

                <div className="dashboard-number">
                  {newInquiries}
                </div>

              </Card.Body>

            </Card>

          </Col>


          <Col sm={6} lg={3}>

            <Card
              className="
                h-100
                dashboard-summary-card
                dashboard-booked
              "
            >

              <Card.Body>

                <p className="text-muted mb-1">
                  Booked
                </p>

                <div className="dashboard-number">
                  {bookedInquiries}
                </div>

              </Card.Body>

            </Card>

          </Col>


          <Col sm={6} lg={3}>

            <Card
              className="
                h-100
                dashboard-summary-card
                dashboard-completed
              "
            >

              <Card.Body>

                <p className="text-muted mb-1">
                  Completed
                </p>

                <div className="dashboard-number">
                  {completedInquiries}
                </div>

              </Card.Body>

            </Card>

          </Col>

        </Row>


        {/* FILTERS */}

        <Card className="mb-4">

          <Card.Body>

            <Row className="g-3">

              <Col md={5}>

                <Form.Control
                  type="text"
                  placeholder="Search client, email, or event type..."
                  value={search}
                  onChange={(event) =>
                    setSearch(
                      event.target.value
                    )
                  }
                />

              </Col>


              <Col md={3}>

                <Form.Select
                  value={statusFilter}
                  onChange={(event) =>
                    setStatusFilter(
                      event.target.value
                    )
                  }
                >

                  <option value="All">
                    All Statuses
                  </option>

                  <option value="New">
                    New
                  </option>

                  <option value="Contacted">
                    Contacted
                  </option>

                  <option value="Booked">
                    Booked
                  </option>

                  <option value="Completed">
                    Completed
                  </option>

                </Form.Select>

              </Col>


              <Col md={4}>

                <Form.Select
                  value={sortOption}
                  onChange={(event) =>
                    setSortOption(
                      event.target.value
                    )
                  }
                >

                  <option value="newest">
                    Newest First
                  </option>

                  <option value="oldest">
                    Oldest First
                  </option>

                  <option value="eventDate">
                    Event Date
                  </option>

                  <option value="name">
                    Client Name
                  </option>

                </Form.Select>

              </Col>

            </Row>

          </Card.Body>

        </Card>


        {/* INQUIRY TABLE */}

        <Card>

          <Card.Body className="p-0">

            {filteredInquiries.length ===
            0 ? (

              <div className="p-4">

                <Alert
                  variant="info"
                  className="mb-0"
                >
                  No inquiries match your
                  current search or filter.
                </Alert>

              </div>

            ) : (

              <div className="table-responsive">

                <Table
                  hover
                  className="mb-0"
                >

                  <thead>

                    <tr>

                      <th>
                        Client
                      </th>

                      <th>
                        Event
                      </th>

                      <th>
                        Event Date
                      </th>

                      <th>
                        Status
                      </th>

                      <th>
                        Actions
                      </th>

                    </tr>

                  </thead>


                  <tbody>

                    {filteredInquiries.map(
                      (inquiry) => (

                        <tr key={inquiry.id}>

                          <td>

                            <strong>
                              {
                                inquiry.firstName
                              }{' '}
                              {
                                inquiry.lastName
                              }
                            </strong>

                            <br />

                            <small className="text-muted">
                              {
                                inquiry.email
                              }
                            </small>

                          </td>


                          <td>
                            {
                              inquiry.eventType
                            }
                          </td>


                          <td>
                            {
                              inquiry.eventDate
                            }
                          </td>


                          <td>

                            <Form.Select
                              size="sm"
                              value={
                                inquiry.status
                              }
                              onChange={(
                                event
                              ) =>
                                updateStatus(
                                  inquiry.id,
                                  event.target
                                    .value
                                )
                              }
                            >

                              <option value="New">
                                New
                              </option>

                              <option value="Contacted">
                                Contacted
                              </option>

                              <option value="Booked">
                                Booked
                              </option>

                              <option value="Completed">
                                Completed
                              </option>

                            </Form.Select>

                          </td>


                          <td>

                            <Button
                              size="sm"
                              variant="outline-dark"
                              onClick={() =>
                                navigate(
                                  `/admin/inquiries/${inquiry.id}`
                                )
                              }
                            >
                              View Details
                            </Button>

                          </td>

                        </tr>

                      )
                    )}

                  </tbody>

                </Table>

              </div>

            )}

          </Card.Body>

        </Card>

      </Container>

    </section>
  );
}

export default AdminDashboard;