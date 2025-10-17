import { useState } from "react";

function ConditionalRender() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <h3>Conditional Rendering Example</h3>
      {isLoggedIn ? <p>Welcome back, User!</p> : <p>Please log in.</p>}
      <button
        className="btn btn-primary mt-2"
        onClick={() => setIsLoggedIn(!isLoggedIn)}
      >
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}
export default ConditionalRender;
