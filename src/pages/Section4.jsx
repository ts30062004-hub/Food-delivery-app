import React from 'react'
import { Container, Row, Col } from 'react-bootstrap';
import PromotionImage from "../assets/promotion/pro.png"


const Section4 = () => {
  return (
    <>
    <section className="promotion_section">
        <Container>
            <Row className="align-items-center">
                <Col lg={6} className="text-center mb-5 mb-lg-0">
                <img src={PromotionImage} className="img-fluid" alt="Promotion" />
                </Col>
                <Col lg={6} className="px-5">
                <h2>Nothing brings people together like a good burger </h2>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae incidunt, nulla suscipit soluta, in delectus reiciendis maxime ad voluptatibus nostrum quae tenetur! Omnis impedit voluptatem quibusdam sed fugiat eveniet vero.
                </p>
                <ul>
                  <li>
                    <p>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, molestias. Consequuntur iste illo officia laborum soluta doloremque assumenda, exercitationem eos, mollitia ad fugit.
                    </p>
                  </li>
                  <li>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quo dolor natus iure autem dignissimos cupiditate quidem, delectus dolores voluptatum, nostrum eum perspiciatis non .</p>
                  </li>
                  <li>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatibus.</p>
                  </li>
                </ul>
                </Col>
            </Row>
        </Container>
    </section>
    <section className="bg_parallax_scroll"></section>
    </>
  )
}

export default Section4