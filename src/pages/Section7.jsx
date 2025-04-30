import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Section7 = () => {
  return (
    <section className="contact_section" style={{ padding: '60px 0', backgroundColor: '#f8f9fa' }}>
      <Container>
        <Row className="justify-content-center">
          <Col sm={8} className="text-center">
            <h4 className="mb-3-3">We Guarantee</h4>
            <h1 className="mb-4-4">30 Minutes Delivery</h1>
            <p className="mb-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae similique porro inventore iste, unde recusandae dolorem temporibus possimus eius, voluptate, cumque eos praesentium ducimus ex natus ullam earum ut voluptates?
            </p>
            <Link to="/" className="btn btn-danger px-4 py-2 rounded-0">
              Call : 123-456-789
            </Link>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Section7;
