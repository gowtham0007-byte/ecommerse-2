import React, { useState } from "react";
import { Form, Button, Container, Row, Col } from "react-bootstrap";

function SignupScreen() {
  const [Formvalues, setFormvalues] = useState({
    firstname: null,
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    gender: "",
  
    terms: false,
  });
  const [Formerrors, setFormerrors] = useState({
    firstname: null,
    lastname: null,
    email: null,
    password: null,
    confirmPassword: null,
    phone: null,
    gender: null,
  
    terms:null,
  });

  const handleChange = (e) => {
    console.log(e.target.value);
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;

    setFormvalues({
      ...Formvalues,
      [name]: newValue,
    });
    validateField(name, newValue);
  };
  const getvalidationClass=(name)=>{
      if(Formvalues[name]=="")return "";
      return Formerrors[name]?"is-invalid":"is-valid"
      
    }

  const isFormvalid = () => {
   return Object.values(Formerrors).every((error) => error === null) &&
    Object.values(Formvalues).every((value) => value !== "" && value !== false);
  };

  const validateField = (name, value) => {
    let errorMessage = null;
    switch (name) {
      case "firstname":
      case "lastname":
        if (!value) {
          errorMessage = "This field is required";
        }
        break;
      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          errorMessage = "Invalid email address";
        }
        break;
      case "password":
        if (value.length < 6) {
          errorMessage = "Password must be at least 6 characters long";
        }
        break;
      case "confirmPassword":
        if (value !== Formvalues.password) {
          errorMessage = "Passwords do not match";
        }
        break;
      case "phone":
        if (!value || value.length !== 10) {
          errorMessage = "Phone number must be 10 digits long";
        }
        break;
      case "gender":
        if (!value) {
          errorMessage = "Please select a gender";
        }
        break;
      case "terms":
        if (!value) {
          errorMessage = "You must agree to the terms and conditions";
        }
        break;

      default:
        break;
    }
  setFormerrors({
  ...Formerrors,
  [name]:errorMessage
})
};
 return (
    <>
      <Container>
        <Row>
          <Col md="3"></Col>
          <Col md="6">
            <Form>
              <br />
              <h1 className="text-center">Sign Up</h1>
              <Form.Group controlId="firstname" className="mt-3">
                <Form.Label>First Name</Form.Label>
                <Form.Control
                  type="name"
                  placeholder="Enter First Name"
                  name="firstname"
                  value={Formvalues.firstname}
                  onChange={handleChange}
                  isInvalid={!!Formerrors.firstname}
                  className={ getvalidationClass("firstname")}
                ></Form.Control>

                <Form.Control.Feedback type="invalid">
                  {Formerrors.firstname}
                </Form.Control.Feedback>

              </Form.Group>
              <Form.Group controlId="lastname" className="mt-3">
                <Form.Label>Last Name</Form.Label>
                <Form.Control
                  type="name"
                  placeholder="Enter Last Name"
                  name="lastname"
                  value={Formvalues.lastname}
                  onChange={handleChange}
                  isInvalid={!!Formerrors.lastname}
                   className={ getvalidationClass("lastname")}
                ></Form.Control>
                <Form.Control.Feedback type="invalid">
                  {Formerrors.lastname}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group controlId="email" className="mt-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter Email"
                  name="email"
                  value={Formvalues.email}
                  onChange={handleChange}
                  isInvalid={!!Formerrors.email}
                   className={ getvalidationClass("email")}
                ></Form.Control>
                <Form.Control.Feedback type="invalid">
                  {Formerrors.email}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group controlId="password" className="mt-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter Password"
                  name="password"
                  value={Formvalues.password}
                  onChange={handleChange}
                  isInvalid={!!Formerrors.password}
                   className={ getvalidationClass("password")}
                ></Form.Control>
                <Form.Control.Feedback type="invalid">
                  {Formerrors.password}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group controlId="pass1" className="mt-3">
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter Password"
                  name="confirmPassword"
                  value={Formvalues.confirmPassword}
                  onChange={handleChange}
                  isInvalid={!!Formerrors.confirmPassword}
                   className={ getvalidationClass("confirmPassword")}
                ></Form.Control>
                <Form.Control.Feedback type="invalid">
                  {Formerrors.confirmPassword}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group controlId="pass2" className="mt-3">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="Enter Phone Number"
                  name="phone"
                  value={Formvalues.phone}
                  onChange={handleChange}
                  isInvalid={!!Formerrors.phone}
                   className={ getvalidationClass("phone")}
                ></Form.Control>
                <Form.Control.Feedback type="invalid">
                  {Formerrors.phone}
                </Form.Control.Feedback>
              </Form.Group>
              <br/>
              <Form.Select
                aria-label="select gender"
               
                name="gender"
                value={Formvalues.gender}
                onChange={handleChange}
                isInvalid={!!Formerrors.gender}
                className={ getvalidationClass("gender")}
              >
                <option>Select Gender</option>
                <option value="1">Male</option>
                <option value="2">Female</option>
                <option value="3">Other</option>
              </Form.Select>
              <Form.Control.Feedback type="invalid">
                {Formerrors.gender} 
              </Form.Control.Feedback>



              <Form.Group className="mt-3" controlId="formBasicCheckbox">
                <Form.Check
                  type="checkbox"
                  label="I agree to the terms and conditions"
                  name="terms"
                  value={Formvalues.terms}
                  checked={Formvalues.terms}
                  onChange={handleChange}
                  isInvalid={!!Formerrors.terms}
                  className={ getvalidationClass("terms")}
                />
                <Form.Control.Feedback type="invalid">
                  {Formerrors.terms}
                </Form.Control.Feedback>
              </Form.Group>
              <Button
                className="mt-4"
                variant="primary"
                disabled={!isFormvalid()}
              >
                Sign Up
              </Button>
            </Form>
          </Col>
          <Col md="3"></Col>
        </Row>
      </Container>
    </>
  );
}

export default SignupScreen;
