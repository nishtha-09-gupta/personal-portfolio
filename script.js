
const projects = [
    {
        id: 0,
        title: "Carevault",
        description: "A healthcare platform designed to help people keep their care information organized and accessible.",
        image: "carevault.svg",
        tags: ["Healthcare", "Care Management", "Web App"],
        liveLink: "https://carevault-azure.vercel.app/",
        codeLink: "https://github.com/nishtha-09-gupta/Carevault"
    },
    {
        id: 1,
        title: "Paysphere",
        description: "A UI/UX hackathon concept for a more accessible way to pay, designed with the needs of visually impaired people in mind.",
        image: "paysphere.png",
        tags: ["UI/UX Design", "Accessibility", "Hackathon"],
        pitchDeckLink: "https://drive.google.com/file/d/14hMDeUpSumOU6gkPF6XW-5CjXuY0qzCb/view?usp=sharing"
    },
    {
        id: 2,
        title: "Freshkart: E-Commerce Store",
        description: "A full-stack, responsive e-commerce platform offering essential groceries, featuring secure payment integration.",
        image: "freshkart.png", 
        tags: ["MERN", "Tailwind","Stripe","Cloudinary"],
        liveLink: "https://freshkartt-deploy-rryp.vercel.app/",
        codeLink: "https://github.com/nishtha-09-gupta/Freshkartt-deploy"
    },
    {
        id: 3,
        title: "Credit Decision Console",
        description: "An ML-powered lending decision assistant that analyzes borrower profiles, estimates default risk, and recommends a lending action.",
        image: "credit-decision-console.png",
        tags: ["Machine Learning", "Credit Risk", "Streamlit"],
        liveLink: "https://genaicapstonep.streamlit.app/",
        codeLink: "https://github.com/nishtha-09-gupta/gen_ai_capstone-main"
    },
    {
        id: 4,
        title: "Yapster Chat App",
        description: "A real-time chatting application built with the MERN stack and Socket.io for seamless, instant communication.",
        image: "yapster.png", 
        tags: ["MERN", "Socket.io","Tailwind","Cloudinary"],
        liveLink: "https://chat-app-client-gules-six.vercel.app/login",
        codeLink: "https://github.com/nishtha-09-gupta/chat-app"
      },
      {
      id: 5,
      title: "Kavach AI",
      description: "An autonomous agentic emergency dispatch system that uses voice and vision AI to assess emergencies, determine severity, and intelligently dispatch the appropriate emergency response unit in real time.",
      image: "kavach.png",
      tags: ["React", "Node.js", "Express", "Groq", "Gemini", "SSE"],
      liveLink: "https://kavach-ai-roan.vercel.app/",
      codeLink: "https://github.com/nishtha-09-gupta/kavach-ai"
},
    // {
    //   id: 3,
    //   title: "University Website",
    //   description: "A fully responsive, multi-page website showcasing a university's essential information and services.",
    //   image: "edu.png",
    //   tags: ["HTML", "CSS", "JavaScript"],
    //   liveLink: "https://nishtha-09-gupta.github.io/html-css-project/",
    //   codeLink: "https://github.com/nishtha-09-gupta/html-css-project"
    // },
//     {
//     id: 3,
//     title: "Housifyy: Real Estate Marketplace",
//     description:
//       "A full-stack MERN real estate marketplace with secure JWT authentication, property listings, seller dashboard, profile management, and MongoDB-backed data persistence.",
//     image: "housifyy.png", 
//     tags: ["MERN", "JWT", "MongoDB", "Express", "Vite", "Tailwind"],
//     liveLink: "https://housifyy-frontend.vercel.app",
//     codeLink: "https://github.com/nishtha-09-gupta/Housifyy",
//   },
    // {
    //     id: 4,
    //     title:"Recipe Finder",
    //     description:"A vintage themed recipe finder with smooth UI and live API integration, helping users discover recipes effortlessly.",
    //     image:"newgrandma.png",
    //     tags:["HTML","CSS","React"],
    //     liveLink:"https://nishtha-09-gupta.github.io/grandmas-recipe/",
    //     codeLink:"https://github.com/nishtha-09-gupta/grandmas-recipe"
    // }
];


const timelineData = [
    {  title: "AI/ML Volunteer, GDG", text: "Actively volunteered at Google Developer Group (GDG), engaging in community building and technical activities.", image: "gdg.png" },
    {  title: "Hackathon Champion", title: "Hackathon Champion", text: "Secured 1st place at the Visual Vortex Hackathon organized by GDG.", image: "me.jpeg" },
    { title: "Secretary, AI/ML Club", text: "Appointed as the Secretary of the college's AI/ML Club, organizing workshops and events.", image: "aiml.png" },
    {  title: "Open Source Supercontributor", text: "Recognised as a Supercontributor during Hacktoberfest for significant open-source contributions.", image: "hacktober.png" },
    { title: "Co-Founder, Nuvi Brainz", text: "Co-founded Nuvi Brainz, an innovative AI-driven startup initiative.", image: "nuvi.png" },
    { title: "GTM Intern, Camorent", text: "October 2026 – Present", image: "" }
];



function renderProjects() {
    const projectsGrid = document.getElementById("projectsGrid");
    if (!projectsGrid) return;
    
    projectsGrid.innerHTML = projects.map(project => {
        const tagsHtml = project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('');
        const links = [
            project.liveLink && `<a href="${project.liveLink}" target="_blank" rel="noopener noreferrer" class="link-live"><i class="fas fa-external-link-alt"></i> Live Site</a>`,
            project.codeLink && `<a href="${project.codeLink}" target="_blank" rel="noopener noreferrer" class="link-code"><i class="fab fa-github"></i> Source Code</a>`,
            project.pitchDeckLink && `<a href="${project.pitchDeckLink}" target="_blank" rel="noopener noreferrer" class="link-code"><i class="fas fa-file-powerpoint"></i> Pitch Deck</a>`
        ].filter(Boolean).join('');

        return `
            <div class="project-card">
                <div class="project-image-wrapper">
                    <img src="./${project.image}" alt="${project.title}" loading="lazy" />
                </div>
                <div class="project-info">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="project-tags">${tagsHtml}</div>
                    <div class="project-links">${links}</div>
                </div>
            </div>
        `;
    }).join('');
}

function renderTimeline() {
    const timelineList = document.getElementById("timelineList");
    if (!timelineList) return;
    timelineList.innerHTML = timelineData.slice().reverse().map(item => {
        return `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <h3>${item.title}</h3>
                    <p>${item.text}</p>
                    </div>
            </div>
        `;
    }).join('');
}

document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.getElementById("navLinks");
    const menuToggle = document.getElementById("menuToggle");
    
    if (menuToggle) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }
    
    if (navLinks) {
        navLinks.querySelectorAll("a").forEach(a => {
            a.addEventListener("click", () => navLinks.classList.remove("active"));
        });
    }

    renderProjects();
    renderTimeline();

    const motionTargets = document.querySelectorAll(
        ".section-title, .about-text-content, .about-photo-wrapper, .skill-item, .timeline-item, .project-card, .contact-grid > *"
    );

    if ("IntersectionObserver" in window) {
        document.body.classList.add("motion-ready");
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

        motionTargets.forEach((element, index) => {
            element.classList.add("reveal-on-scroll");
            element.style.setProperty("--reveal-delay", `${(index % 5) * 70}ms`);
            revealObserver.observe(element);
        });
    }

    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = contactForm.name.value.trim();
            const email = contactForm.email.value.trim();
            const messageText = contactForm.message.value.trim();
            
            const recipient = "nishthagupta209@gmail.com";
            const subject = `Portfolio Inquiry from ${name || "Visitor"}`;
            const body = `Name: ${name || "N/A"}\nEmail: ${email || "N/A"}\n\nMessage:\n${messageText || "(no message)"}`;
            
            const mailtoUrl = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.location.href = mailtoUrl;

            alert(`Thanks ${name || "there"}! Please click send in your mail app to deliver the message.`);
            
            contactForm.reset();
        });
    }
});
