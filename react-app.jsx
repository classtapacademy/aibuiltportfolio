// React Portfolio Sections (Babel/JSX)

const SectionHeader = ({ kicker, title, subtitle }) => (
  <div className="section-header fade-in-on-scroll">
    <div className="section-kicker">{kicker}</div>
    <h2 className="section-title">{title}</h2>
    {subtitle && <p className="section-subtitle">{subtitle}</p>}
  </div>
);

const AboutSection = () => (
  <div className="section-container">
    <SectionHeader kicker="About" title="Full Stack Developer" subtitle="I build performant, scalable web apps end-to-end." />
    <div className="card-grid">
      <div className="card hover-glow hover-tilt fade-in-on-scroll">
        <div className="card-content">
          <h3 className="card-title">Hi, I'm Rohit 👋</h3>
          <p className="card-subtitle">EEE Graduate (2025) — GPREC, Kurnool</p>
          <p style={{ marginTop: '12px' }}>
            I specialize in modern frontend with React and robust backend with Java/Spring. I care about clean code,
            smooth UX, and shipping reliable features.
          </p>
          <div className="highlight-list">
            <div className="highlight">React, JavaScript (ES6+), HTML5, CSS3</div>
            <div className="highlight">Java, Spring, Spring Boot, Hibernate</div>
            <div className="highlight">MongoDB, MySQL, Oracle</div>
            <div className="highlight">Git, Postman, VS Code</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const SkillCard = ({ title, emoji, items }) => (
  <div className="card hover-glow hover-tilt fade-in-on-scroll">
    <div className="card-content">
      <h3 className="card-title">{emoji} {title}</h3>
      <div className="pills">
        {items.map((s) => (
          <span key={s} className="pill">{s}</span>
        ))}
      </div>
    </div>
  </div>
);

const SkillsSection = () => {
  const frontend = ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React'];
  const backend = ['Java', 'Spring', 'Spring Boot', 'Hibernate', 'Node.js', 'Express.js'];
  const databases = ['MySQL', 'Oracle', 'MongoDB'];
  const tools = ['Git', 'Postman', 'VS Code'];

  return (
    <div className="section-container">
      <SectionHeader kicker="Skills" title="What I Work With" subtitle="Strong across frontend, backend, and databases." />
      <div className="card-grid">
        <SkillCard title="Frontend" emoji="⚡" items={frontend} />
        <SkillCard title="Backend" emoji="🛠️" items={backend} />
        <SkillCard title="Databases" emoji="🗄️" items={databases} />
        <SkillCard title="Tools" emoji="🧰" items={tools} />
      </div>
    </div>
  );
};

const ProjectCard = ({ title, desc, tags, live, source }) => (
  <div className="card project-card hover-glow hover-tilt fade-in-on-scroll"
       onMouseMove={(e) => {
         const rect = e.currentTarget.getBoundingClientRect();
         const mx = ((e.clientX - rect.left) / rect.width) * 100 + '%';
         const my = ((e.clientY - rect.top) / rect.height) * 100 + '%';
         e.currentTarget.style.setProperty('--mx', mx);
         e.currentTarget.style.setProperty('--my', my);
       }}>
    <div className="project-media" />
    <div className="project-body">
      <div className="project-title">{title}</div>
      <div className="project-desc">{desc}</div>
      <div className="project-tags">
        {tags.map((t) => (<span key={t} className="tag">{t}</span>))}
      </div>
      <div className="project-actions">
        <a className="btn btn-primary" href={live} target="_blank" rel="noreferrer">Live</a>
        <a className="btn btn-outline" href={source} target="_blank" rel="noreferrer">Source</a>
      </div>
    </div>
  </div>
);

const ProjectsSection = () => {
  const projects = [
    {
      title: 'Food Delivery Application',
      desc: 'End-to-end food ordering platform with real-time order tracking and secure payments.',
      tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
      live: '#', // replace with deployed URL
      source: '#', // replace with repo URL
    },
    {
      title: 'E-commerce Web Application',
      desc: 'A modern storefront with product browsing, cart, checkout, and admin dashboard.',
      tags: ['React', 'Redux', 'Spring Boot', 'MySQL'],
      live: '#',
      source: '#',
    },
    {
      title: 'Portfolio Website',
      desc: 'This animated portfolio showcasing my skills, projects, and contact info.',
      tags: ['HTML', 'CSS', 'JavaScript', 'React'],
      live: '#',
      source: '#',
    }
  ];

  return (
    <div className="section-container">
      <SectionHeader kicker="Projects" title="Selected Work" subtitle="A few things I’ve built recently." />
      <div className="card-grid">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </div>
  );
};

const ExperienceCard = ({ title, period, details }) => (
  <div className="card timeline-item hover-glow fade-in-on-scroll">
    <span className="timeline-dot" />
    <div className="card-content">
      <div className="card-title">{title}</div>
      <div className="card-subtitle">{period}</div>
      <p style={{ marginTop: '10px' }}>{details}</p>
    </div>
  </div>
);

const ExperienceSection = () => (
  <div className="section-container">
    <SectionHeader kicker="Experience" title="Education & Recent Work" />
    <div className="timeline">
      <ExperienceCard title="EEE Graduate — GPREC, Kurnool" period="2019 — 2025" details="Electronics and Electrical Engineering. Built several software projects alongside academics." />
      <ExperienceCard title="Full Stack Projects" period="2023 — Present" details="Hands-on with React, Java/Spring Boot, and databases (MySQL, MongoDB, Oracle)." />
    </div>
  </div>
);

const ContactSection = () => (
  <div className="section-container">
    <SectionHeader kicker="Contact" title="Let’s Build Something" subtitle="I’m open to full-time roles, internships, and freelance opportunities." />
    <div className="card-grid">
      <div className="card hover-glow fade-in-on-scroll">
        <div className="card-content">
          <h3 className="card-title">Get in touch</h3>
          <p className="card-subtitle">Reach me via email or connect on LinkedIn/GitHub.</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '14px', flexWrap: 'wrap' }}>
            <a className="btn btn-primary" href="mailto:rohitravinder@example.com">Email</a>
            <a className="btn btn-outline" href="https://linkedin.com/in/rohitravinder" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn btn-outline" href="https://github.com/rohitravinder" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Mount per-section
const mounts = [
  ['about-root', AboutSection],
  ['skills-root', SkillsSection],
  ['projects-root', ProjectsSection],
  ['experience-root', ExperienceSection],
  ['contact-root', ContactSection],
];

mounts.forEach(([id, Comp]) => {
  const el = document.getElementById(id);
  if (el) {
    const root = ReactDOM.createRoot(el);
    root.render(<Comp />);
  }
});

// Notify vanilla JS to re-observe animations
setTimeout(() => {
  document.dispatchEvent(new CustomEvent('reactRendered'));
}, 0); 