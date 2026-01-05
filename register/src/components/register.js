import { useState } from "react";
import "../App.css";

function Register({ setActiveTab }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    const userDetails = { firstName, lastName, dob, gender, email, password };
    localStorage.setItem("user", JSON.stringify(userDetails));
    alert("Registered Successfully!");
    setActiveTab("login"); // Switch to login automatically
  };

  return (
    <div className="container">
      <div className="form-box">
        <h2>Register</h2>
        <form onSubmit={handleRegister}>
          <input type="text" placeholder="First Name" onChange={(e)=>setFirstName(e.target.value)} required />
          <input type="text" placeholder="Last Name" onChange={(e)=>setLastName(e.target.value)} required />
          <input type="date" onChange={(e)=>setDob(e.target.value)} required />
          <select onChange={(e)=>setGender(e.target.value)} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <input type="email" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} required />
          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}

export default Register;


