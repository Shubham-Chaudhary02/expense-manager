import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    await axios.post("http://localhost:5000/api/register", {
      name,
      email,
      password
    });

    navigate("/");
  };

  return (
    <div>
      <h2>Register</h2>
      <input onChange={(e)=>setName(e.target.value)} placeholder="Name"/>
      <input onChange={(e)=>setEmail(e.target.value)} placeholder="Email"/>
      <input type="password" onChange={(e)=>setPassword(e.target.value)} placeholder="Password"/>
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;