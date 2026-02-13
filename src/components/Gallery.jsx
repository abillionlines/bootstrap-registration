import { Row, Col, Image, Button } from "react-bootstrap";
import chicagoImage from "../assets/chicago-evening--m.jpg";

function Gallery() {
  return (
    <Row className="mb-5">
      <Col xs={12}>
        <h3 className="mb-3">Gallery</h3>
        <div className="mb-4">
          <Image
            src={chicagoImage}
            alt="Main banner"
            fluid
            className="w-100"
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />
        </div>

        <div className="text-center mb-4">
          <Image
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop"
            alt="Profile"
            roundedCircle
            style={{ width: "200px", height: "200px", objectFit: "cover" }}
          />
        </div>

        <div className="text-center">
          <Button variant="primary" className="mb-2">
            Visible on All Screens
          </Button>
          <br />
          <Button variant="secondary" className="mb-2 d-none d-md-inline-block">
            Hidden on Small Screens
          </Button>
        </div>
      </Col>
    </Row>
  );
}

export default Gallery;
