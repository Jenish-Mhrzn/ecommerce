import React, { useState, useEffect } from "react";
import "./Signup.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const InitialValues = { username: "", email: "", password: "" };
  const [formValues, setFormValues] = useState(InitialValues);
  const [formError, setFormError] = useState({});
  const [isSubmit, setIsSubmit] = useState(false);

  const handlechange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handlesubmit = (e) => {
    e.preventDefault();
    setFormError(validate(formValues));
    setIsSubmit(true);
  };

  useEffect(() => {
    console.log(formError);
    if (Object.keys(formError).length === 0 && isSubmit) {
      console.log(formValues);
      navigate("/welcome", { state: { username: formValues.username } });
    }
  }, [formError]);

  const validate = (values) => {
    const error = {};
    const regex1 = /^[A-Z a-z]+$/;
    const regex2 = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.username) {
      error.username = "Username is required";
    } else if (!regex1.test(values.username)) {
      error.username = "Username is not valid";
    }
    if (!values.email) {
      error.email = "Email is required";
    } else if (!regex2.test(values.email)) {
      error.email = "Ths is not in the valid format";
    }
    if (!values.password) {
      error.password = "Password is required";
    } else if (values.password.length < 4) {
      error.password = "Password must be more than 4";
    } else if (values.password.length > 10) {
      error.password = "Password must be less than 10";
    }

    return error;
  };

  return (
    <div className="signup">
      <form action="" onSubmit={handlesubmit}>
        <h1>SIGN UP</h1>
        <br />
        <label htmlFor="">Username:</label>
        <br />
        <input
          type="text"
          name="username"
          placeholder="Enter your name..."
          onChange={handlechange}
          value={formValues.username}
        />
        <br />
        <h4>{formError.username}</h4>

        <label htmlFor="">Email:</label>
        <br />
        <input
          type="email"
          name="email"
          placeholder="Enter your email..."
          onChange={handlechange}
          value={formValues.email}
        />
        <br />
        <h4>{formError.email}</h4>

        <label htmlFor="">Password:</label>
        <br />
        <input
          type="password"
          name="password"
          placeholder="Enter your password..."
          onChange={handlechange}
          value={formValues.password}
        />
        <br />
        <h4>{formError.password}</h4>

        <div className="button">
          <button className="btn login-btn" type="submit">
            SignUp
          </button>
        </div>
      </form>
    </div>
  );
};

export default Signup;
