import React from 'react';
import { Container, Row, Col, Carousel } from 'react-bootstrap';
import user1 from "../assets/blog/review-author-1.jpg";
import user2 from "../assets/blog/review-author-2.jpg";
import user3 from "../assets/blog/review-author-3.jpg";
import user5 from "../assets/blog/review-author-5.jpg";

const Section6 = () => {
  return (
    <section className="blog_section" style={{ padding: '50px 0' }}>
      <Container>
        <Row className="justify-content-center">
          <Col md={10}>
            <Carousel indicators={false} controls={false} interval={1000} fade>
              <Carousel.Item>
                <div className="text-center">
                  <div className="user_img mb-3">
                    <img
                      src={user1}
                      className="img-fluid rounded-circle"
                      alt="user-1"
                      style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                    />
                  </div>
                  <p className="mb-3">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Labore tenetur incidunt id, sapiente provident tempore dicta quia odit corporis ducimus libero aliquid culpa adipisci blanditiis iste, nesciunt assumenda similique.
                  </p>
                  <div className="item_rating mb-2">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="bi bi-star-fill" style={{ color: "#ffc107", marginRight: "2px" }}></i>
                    ))}
                  </div>
                  <h5 className="fw-bold">BY AMELIE NEWLOVE</h5>
                </div>
              </Carousel.Item>

              <Carousel.Item>
                <div className="text-center">
                  <div className="user_img mb-3">
                    <img
                      src={user2}
                      className="img-fluid rounded-circle"
                      alt="user-2"
                      style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                    />
                  </div>
                  <p className="mb-3">
                    Great experience, very professional and timely service! Definitely recommend to others.
                  </p>
                  <div className="item_rating mb-2">
                    {[...Array(4)].map((_, i) => (
                      <i key={i} className="bi bi-star-fill" style={{ color: "#ffc107", marginRight: "2px" }}></i>
                    ))}
                    <i className="bi bi-star" style={{ color: "#ffc107" }}></i>
                  </div>
                  <h5 className="fw-bold">BY JOHN DOE</h5>
                </div>
              </Carousel.Item>

              <Carousel.Item>
                <div className="text-center">
                  <div className="user_img mb-3">
                    <img
                      src={user3}
                      className="img-fluid rounded-circle"
                      alt="user-3"
                      style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                    />
                  </div>
                  <p className="mb-3">
                    Amazing! The quality exceeded my expectations. Will definitely return.
                  </p>
                  <div className="item_rating mb-2">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="bi bi-star-fill" style={{ color: "#ffc107", marginRight: "2px" }}></i>
                    ))}
                  </div>
                  <h5 className="fw-bold">BY SARAH SMITH</h5>
                </div>
              </Carousel.Item>

              <Carousel.Item>
                <div className="text-center">
                  <div className="user_img mb-3">
                    <img
                      src={user5}
                      className="img-fluid rounded-circle"
                      alt="user-5"
                      style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                    />
                  </div>
                  <p className="mb-3">
                    Fast delivery, great communication, and a wonderful final product.
                  </p>
                  <div className="item_rating mb-2">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="bi bi-star-fill" style={{ color: "#ffc107", marginRight: "2px" }}></i>
                    ))}
                  </div>
                  <h5 className="fw-bold">BY MICHAEL BROWN</h5>
                </div>
              </Carousel.Item>
            </Carousel>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Section6;
