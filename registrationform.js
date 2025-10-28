import { useState } from "react";
import "./RegistrationForm.css"; // link to CSS file

function RegistrationForm() {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  // handle form changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const { fullname, email, password, confirmPassword } = formData;

    if (!fullname || !email || !password || !confirmPassword) {
      setMessage("⚠️ All fields are required!");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("❌ Passwords do not match!");
      return;
    }

    setMessage("✅ Registration Successful!");
    console.log("User Registered:", formData);

    // reset form
    setFormData({
      fullname: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="form-box">
        <h2>Register</h2>

        {message && <p className="msg">{message}</p>}

        <label>Full Name</label>
        <input
          type="text"
          name="fullname"
          value={formData.fullname}
          onChange={handleChange}
          placeholder="Enter your full name"
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter password"
        />

        <label>Confirm Password</label>
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm password"
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default RegistrationForm;