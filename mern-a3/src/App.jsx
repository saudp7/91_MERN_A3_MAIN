import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import ConditionalRender from "./components/ConditionalRender";
import ListRender from "./components/ListRender";
import NestedComponent from "./components/NestedComponent";
import FormUseState from "./components/FormUseState";
import FormUseRef from "./components/FormUseRef";
import DigitalClock from "./components/DigitalClock";
import LiveValidation from "./components/LiveValidation";
import DataFilter from "./components/DataFilter";
import CrudFrontend from "./components/CrudFrontend";

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-3">
        <Link className="navbar-brand text-light" to="/">React Assignment</Link>
        <ul className="navbar-nav">
          <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/conditional">Conditional</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/list">List</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/nested">Nested</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/form1">Form (useState)</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/form2">Form (useRef)</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/clock">Clock</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/validate">Validation</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/filter">Filter</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/crud">CRUD</Link></li>
        </ul>
      </nav>

      <div className="container mt-3">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/conditional" element={<ConditionalRender />} />
          <Route path="/list" element={<ListRender />} />
          <Route path="/nested" element={<NestedComponent />} />
          <Route path="/form1" element={<FormUseState />} />
          <Route path="/form2" element={<FormUseRef />} />
          <Route path="/clock" element={<DigitalClock />} />
          <Route path="/validate" element={<LiveValidation />} />
          <Route path="/filter" element={<DataFilter />} />
          <Route path="/crud" element={<CrudFrontend />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
