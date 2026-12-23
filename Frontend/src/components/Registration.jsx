
import { useState } from "react";
import axios from "axios";

function Registration({ onSwitch }) {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  // Handle input changes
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

    setServerError("");
    setSuccessMessage("");
  }

  // Validate form
  function validateForm() {
    let newErrors = {};

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  // Register user with backend
  async function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) return;

    try {
      setIsLoading(true);
      setServerError("");
      setSuccessMessage("");

      const response = await axios.post(
        "http://localhost:5000/auth/register",
        {
          username: formData.username.trim(),
          email: formData.email.trim(),
          password: formData.password
        }
      );

      if (response.data.success) {
        setSuccessMessage("Registration successful! Please login.");

        // Clear registration form
        setFormData({
          username: "",
          email: "",
          password: "",
          confirmPassword: ""
        });
      }

    } catch (error) {
      setServerError(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setIsLoading(false);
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

          <label htmlFor="registration-username">Username:</label>
          <input
            type="text"
            id="registration-username"
            name="username"
            placeholder="Enter Username"
            value={formData.username}
            onChange={handleChange}
          />
          <span className="error">{errors.username}</span>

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

          <span className="error">{serverError}</span>

          {successMessage && (
            <p>{successMessage}</p>
          )}

          <input
            type="submit"
            className="btn"
            value={isLoading ? "Registering..." : "Register"}
            disabled={isLoading}
          />

          <p>
            Have an account?
            <button
              type="button"
              className="link-button"
              onClick={onSwitch}
              disabled={isLoading}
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
