
import { useState } from "react";
import axios from "axios";

function Login({ onSwitch, onLogin }) {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Handle input changes
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });

    // Clear the error for the current field
    setErrors({
      ...errors,
      [name]: ""
    });

    setServerError("");
  }

  // Validate form
  function validateForm() {
    let newErrors = {};

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  // Handle login with backend API
  async function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) return;

    try {
      setIsLoading(true);
      setServerError("");

      const response = await axios.post(
        "http://localhost:5000/auth/login",
        {
          email: formData.email.trim(),
          password: formData.password
        }
      );

      if (response.data.success) {
        // Send authenticated user data to App.jsx
        onLogin({
  ...response.data.data,
  token: response.data.token
});
      }

    } catch (error) {
      setServerError(
        error.response?.data?.message ||
        "Login failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="main-container">
      <section id="login-section">
        <form
          className="form"
          id="login-form"
          autoComplete="off"
          noValidate
          onSubmit={handleSubmit}
        >
          <h1>Welcome Back</h1>

          <label htmlFor="login-email">Email:</label>

          <input
            type="email"
            name="email"
            id="login-email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
          />

          <span className="error">{errors.email}</span>

          <label htmlFor="login-password">Password:</label>

          <input
            type="password"
            name="password"
            id="login-password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
          />

          <span className="error">{errors.password}</span>

          <span className="error">{serverError}</span>

          <input
            type="submit"
            className="btn"
            value={isLoading ? "Logging in..." : "Login"}
            disabled={isLoading}
          />

          <p>
            Don't have an account?

            <button
              type="button"
              className="link-button"
              onClick={onSwitch}
              disabled={isLoading}
            >
              Registration
            </button>
          </p>

        </form>
      </section>
    </div>
  );
}

export default Login;
