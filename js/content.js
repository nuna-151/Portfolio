// ── Site Content ──
// Update your skills and projects here anytime — no need to touch HTML.

// ── Skills ──
const skills=[
    'PHP', 'JavaScript', 'Java', 'Python', 'MySQL', 'XAMPP', 'C#', 
    'HTML/CSS', 'Git & GitHub', 'Figma & Canva', 'OOP', 
    'Cisco Packet Tracer'
];

//Inject skill tag into the page
const skillsContainer= document.getElementById('skills');

skills.forEach((skill) => {
    const tag= document.createElement('span');
    tag.classList.add('skill-tag');
    tag.textContent= skill;
    skillsContainer.appendChild(tag);
});

//--Projects--
const projects= [
    {
        title: 'Cafe Management System',
        desc: 'Full-stack web app with an AI chatbot, interactive 3D product view, admin dashboard, analytics, and stock management.',
        tech: ['PHP', 'JavaScript', 'HTML/CSS', 'MySQL'],
        github: 'https://github.com/nuna-151/cafe-management-system.git', 
        live: ''
    },
    {
        title: 'E-commerce Website',
        desc: 'Full-stack app with product, cart and order management, user authentication, and a responsive UI',
        tech: ['PHP', 'JavaScript', 'HTML/CSS', 'MySQL'],
        github: 'https://github.com/nuna-151/Ecommerce-Website.git',
        live: ''
    },
    {
        title: 'UI Design — Food Ordering System',
        desc: 'End-to-end UI/UX design with wireframes and user interfaces focused on usability and clean user flows.',
        tech: ['Figma'],
        github: '',
        live: ''
    }
];

//Inject project cards into the page
const grid= document.getElementById('projects-grid');

projects.forEach((project) => {
    // Build tech tags
    const techTags = project.tech
      .map((t) => `<span class = "tech-tag">${t}</span>`)
      .join('');
    
    // Build links
    const githubLink = project.github
      ? `<a href="${project.github}" target="_blank">GitHub →</a>`
      : '';
    const liveLink = project.live 
      ? `<a href="${project.live}" target="_blank">Live Demo →</a>`
      : '';

    // Build  full card HTML
    const card = document.createElement('div');
    card.classList.add('project-card');
    card.innerHTML = `
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.desc}</p>
        <div class="project-tech">${techTags}</div>
        <div class="project-links">${githubLink}${liveLink}</div>
    `;

    grid.appendChild(card);
});
