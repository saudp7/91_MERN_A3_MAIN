import { useState } from "react";

function LiveValidation() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const validateEmail = (value) => {
    setEmail(value);
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    if (!regex.test(value)) setError("Invalid Email Format");
    else setError("");
  };

  return (
    <div>
      <h3>Live Form Validation</h3>
      <input
        type="text"
        placeholder="Enter email"
        className="form-control mb-2"
        value={email}
        onChange={(e) => validateEmail(e.target.value)}
      />
      <p className="text-danger">{error}</p>
    </div>
  );
}
export default LiveValidation;
