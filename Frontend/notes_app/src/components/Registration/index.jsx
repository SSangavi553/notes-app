import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./index.css";

const Registration = () => {
  const [formData, setData] = useState({
    name: "",
    email: "",
    age: "",
    password: "",
  });

  const [err, setErr] = useState("");

  // Handle input change
  const onChangeValue = (e) => {
    setData({ ...formData, [e.target.name]: e.target.value });
    setErr("");
  };

  // Form submit
  const onSubmitForm = async (e) => {
    e.preventDefault();

    // Form validations
    if (formData.name.trim() === "") {
      setErr("**Enter your Name");
      return;
    } else if (!formData.email.includes("@")) {
      setErr("**Enter a valid Email");
      return;
    } else if (formData.age === "" || isNaN(formData.age) || formData.age <= 0) {
      setErr("**Enter a valid Age");
      return;
    } else if (formData.password.length < 7) {
      setErr("**Password must be at least 7 characters");
      return;
    }

    try {
      await axios.post("http://localhost:3000/auth/register", formData);
      alert("Registration Successful ✅");

      // Reset form
      setData({
        name: "",
        email: "",
        age: "",
        password: "",
      });
    } catch (err) {
      setErr("Registration failed ❌");
    }
  };

  return (
    <div className="main-register-container">
      <div className="detail-container">
        <h1 className="notes-heading">📝 Notes App</h1>
        <img
          src="https://tse4.mm.bing.net/th/id/OIP.qymiv86K5K-iMrpqs4_Y1gHaEC?pid=Api&P=0&h=180"
          alt="notes"
          className="notes-image"
        />
        <p className="notes-description">
          This Notes App lets you securely store, edit, and manage your personal
          notes online. Simple and fast, with login and registration features to
          keep your data safe.
        </p>

        <button>
          <Link to="/">Login Here</Link>
        </button>
      </div>

      <div className="register-container">
        <h1 className="register-heading">Register Here!!!!! </h1>
        <form onSubmit={onSubmitForm}>
          <input
            type="text"
            name="name"
            value={formData.name}
            placeholder="Enter Your Name"
            onChange={onChangeValue}
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            placeholder="Enter Your E-mail"
            onChange={onChangeValue}
          />

          <input
            type="number"
            name="age"
            value={formData.age}
            placeholder="Enter Your Age"
            onChange={onChangeValue}
          />

          <input
            type="password"
            name="password"
            value={formData.password}
            placeholder="Enter Minimum 7 Character Password"
            onChange={onChangeValue}
          />

          <p className="error">{err}</p>
          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
};

export default Registration;
