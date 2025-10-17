import { useState } from "react";

function FormUseState() {
  const [form, setForm] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${form.name}, Email: ${form.email}`);
  };

  return (
    <div>
      <h3>Form using useState</h3>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Enter Name"
          className="form-control mb-2"
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Enter Email"
          className="form-control mb-2"
          onChange={handleChange}
        />
        <button className="btn btn-success">Submit</button>
      </form>
    </div>
  );
}
export default FormUseState;
