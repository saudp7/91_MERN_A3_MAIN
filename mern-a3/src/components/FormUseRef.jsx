import { useRef } from "react";

function FormUseRef() {
  const nameRef = useRef();
  const emailRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${nameRef.current.value}, Email: ${emailRef.current.value}`);
  };

  return (
    <div>
      <h3>Form using useRef</h3>
      <form onSubmit={handleSubmit}>
        <input ref={nameRef} placeholder="Enter Name" className="form-control mb-2" />
        <input ref={emailRef} placeholder="Enter Email" className="form-control mb-2" />
        <button className="btn btn-info">Submit</button>
      </form>
    </div>
  );
}
export default FormUseRef;
