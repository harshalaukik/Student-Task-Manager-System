
import { useState } from "react";

function Registration({ onSwitch }) {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });

    setErrors({
      ...errors,
      [name]: ""
    });
  }

  function validateForm() {
    let newErrors = {};

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (validateForm()) {
      console.log("Registration successful", formData);
    }
  }

  return (
    <div className="main-container">
      <section className="registration-section" id="registration-section">

        <form
          className="form"
          id="registration-form"
          autoComplete="off"
          noValidate
          onSubmit={handleSubmit}
        >

          <h1>Create Your Account</h1>

          <label htmlFor="registration-name">Full Name:</label>
          <input
            type="text"
            id="registration-name"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
          />
          <span className="error">{errors.name}</span>

          <label htmlFor="registration-email">Email:</label>
          <input
            type="email"
            id="registration-email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
          />
          <span className="error">{errors.email}</span>

          <label htmlFor="registration-password">Password:</label>
          <input
            type="password"
            id="registration-password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
          />
          <span className="error">{errors.password}</span>

          <label htmlFor="confirm-password">Confirm Password:</label>
          <input
            type="password"
            id="confirm-password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          <span className="error">{errors.confirmPassword}</span>

          <input type="submit" className="btn" value="Register" />

          <p>
            Have an account?
            <button
              type="button"
              className="link-button"
              onClick={onSwitch}
            >
              Login
            </button>
          </p>

        </form>
      </section>
    </div>
  );
}

export default Registration;
