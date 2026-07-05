import React from "react";
import products from "../../Product";
import { useParams, Link } from "react-router-dom";
import { Row, Col, Image, ListGroup, Button, Card } from "react-bootstrap";
function Productdetails({ match }) {
  const { id } = useParams();
  const product = products.find((p) => p._id == id);
  return (
    <>
      <div>
        <Link to="/" className="btn btn-dark my-3 border shadow-sm">
          back
        </Link>
        <Row>
          <Col md={6}>
            <Image src={product.image} alt={product.name} fluid />
          </Col>
          <Col md={3}>
            <ListGroup variant="flush">
              <ListGroup.Item>
                <h3>{product.name}</h3>
              </ListGroup.Item>
              <ListGroup.Item>
                <h5>
                  {" "}
                  Rating :{product.rating} |no of Reviews {product.numReviews}
                </h5>
              </ListGroup.Item>
              <ListGroup.Item>
                <p> Discription :{product.description}</p>
              </ListGroup.Item>
              <ListGroup.Item>
                <h3> Price :{product.price}</h3>
              </ListGroup.Item>
            </ListGroup>
          </Col>

          <Col md={3}>
            <Card className="p-4 border shadow-sm">
              <ListGroup variant="flush">
                <ListGroup.Item>
                <Row>
                  <Col>Status</Col>
               
                  <Col>
                    {product.instock > 0 ? " In Stock" : "out of stock"}
                  </Col>
                   </Row>
                   </ListGroup.Item>

                   <ListGroup.Item>
                <Row>
                  <Col>category</Col>
                  <Col>{product.category}</Col>
                </Row>
                </ListGroup.Item>
                   <ListGroup.Item>
                <Row>
                  <Col>
                  <Button className="btn-block" disabled={product.instock==0} type="button">
                    add to cart
                  </Button>
                  
                  </Col>
                
                </Row>
                </ListGroup.Item>
              </ListGroup>
            </Card>
          </Col>
        </Row>
      </div>
    </>
  );
}

export default Productdetails;
