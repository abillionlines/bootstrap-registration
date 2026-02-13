import { Row, Col, Table } from "react-bootstrap";

function UserTable() {
  const userData = [
    {
      id: 1,
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      registeredDate: "2024-01-15",
    },
    {
      id: 2,
      firstName: "Jane",
      lastName: "Smith",
      email: "jane.smith@example.com",
      registeredDate: "2024-02-20",
    },
    {
      id: 3,
      firstName: "Michael",
      lastName: "Johnson",
      email: "michael.j@example.com",
      registeredDate: "2024-03-10",
    },
    {
      id: 4,
      firstName: "Emily",
      lastName: "Williams",
      email: "emily.w@example.com",
      registeredDate: "2024-03-25",
    },
    {
      id: 5,
      firstName: "David",
      lastName: "Brown",
      email: "david.brown@example.com",
      registeredDate: "2024-04-05",
    },
  ];

  return (
    <Row className="mb-5">
      <Col xs={12}>
        <h3 className="mb-3">Registered Users</h3>
        <div className="table-responsive">
          <Table striped hover>
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Registration Date</th>
              </tr>
            </thead>
            <tbody>
              {userData.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.firstName}</td>
                  <td>{user.lastName}</td>
                  <td>{user.email}</td>
                  <td>{user.registeredDate}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </Col>
    </Row>
  );
}

export default UserTable;
