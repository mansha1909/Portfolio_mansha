  import "./Hero.css";

function Hero() {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <div className="hero">
      <div className="hero-left">
        <h1>Hi, I’m <span>Muthu Mansha</span></h1>
        <p>Software Developer | MERN Stack | Java | Android</p>
        <p className="hero-desc">
          I am a Computer Science Engineering student passionate about building
          real-world applications and continuously improving my technical skills.
        </p>
        <button onClick={scrollToProjects}>View Projects</button>
      </div>

      <div className="hero-right">
        <img src="/profile.png" alt="Muthu Mansha" />
      </div>
    </div>
  );
}

export default Hero;
