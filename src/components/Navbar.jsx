import "./Navbar.css";

function Navbar() {
  return (
    <div className="navbar">
      <h2 className="logo">Muthu Mansha</h2>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <button className="resume-btn">Resume</button>
      </div>
    </div>
  );
}

export default Navbar;
