import { useState } from "react";
import { register } from "../api/auth";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handle = async () => {
    await register({ email, password });
    alert("Registered");
  };

  return (
    <div>
      <h2>Register</h2>

      <input onChange={(e) => setEmail(e.target.value)} />
      <input type="password" onChange={(e) => setPassword(e.target.value)} />

      <button onClick={handle}>Register</button>
    </div>
  );
}
