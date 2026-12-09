document.documentElement.classList.add("js");

// Theme preference
const themeToggle = document.querySelector(".theme-toggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const storedTheme = localStorage.getItem("portfolio-theme");
const initialTheme = storedTheme === "light" || storedTheme === "dark"
    ? storedTheme
    : "dark";

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    if (themeToggle) {
        const isLight = theme === "light";
        themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
        themeToggle.setAttribute("title", isLight ? "Switch to dark mode" : "Switch to light mode");
    }
    if (themeColorMeta) {
        themeColorMeta.setAttribute("content", theme === "light" ? "#f2efe6" : "#101110");
    }
}

applyTheme(initialTheme);

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
        applyTheme(nextTheme);
        localStorage.setItem("portfolio-theme", nextTheme);
    });
}

// Project content and screenshots
const projects = [
    {
        title: "Insight Blog",
        status: "COMPLETED",
        description: "A full-stack editorial publishing platform built with PHP and MySQL. It brings a public website and a custom administrative dashboard together.",
        technology: "PHP and MySQL",
        story: [
            {
                heading: "Overview",
                paragraphs: [
                    "Insight Blog is an editorial publishing platform with a public website and a custom administrative dashboard. It brings together server side processing, database-driven content, and interactive features.",
                    "Administrators can manage published content while visitors browse articles across different categories."
                ]
            },
            {
                heading: "What I built",
                features: [
                    {
                        title: "Content management",
                        description: "I created an administrative interface for writing, editing, organizing, and managing blog posts."
                    },
                    {
                        title: "Admin dashboard",
                        description: "I built an authenticated dashboard with dedicated pages for managing different parts of the platform."
                    },
                    {
                        title: "Database-driven content",
                        description: "I used PHP and MySQLi to retrieve and display articles, including category-based browsing and filtering."
                    },
                    {
                        title: "Dynamic article loading",
                        description: "I added JavaScript functionality so visitors can load more articles without refreshing the page."
                    },
                    {
                        title: "Media management",
                        description: "I added image upload and management features to support publishing and presenting articles."
                    },
                    {
                        title: "Authentication and sessions",
                        description: "I implemented administrator sign-in with password hashing and verification, session handling, and remember-me cookies."
                    },
                    {
                        title: "Rich-text safety",
                        description: "I integrated HTMLPurifier to sanitize rich-text content before it appears on the public website."
                    }
                ]
            },
            {
                heading: "How it works",
                paragraphs: [
                    "PHP handles application logic, form processing, authentication, database communication, and page content. MySQL stores the application data, while JavaScript adds interactivity and asynchronous article loading.",
                    "Composer manages PHP dependencies, including HTMLPurifier for sanitizing rich-text content."
                ]
            },
            {
                heading: "Tools and technologies",
                paragraphs: [
                    "PHP, MySQLi, MySQL, HTML, CSS, Bootstrap, JavaScript, and HTMLPurifier.",
                    "Developed with XAMPP, Composer, Git, GitHub, and Visual Studio Code."
                ]
            },
            {
                heading: "What I learned",
                paragraphs: [
                    "Building Insight Blog gave me practical experience connecting server-side logic, database operations, authentication, content management, and frontend interactions in one application."
                ]
            },
            {
                heading: "Project availability",
                paragraphs: [
                    "This is an independent practice project inspired by editorial publishing platforms. It is not intended for public deployment or hosting and is available only as source code on GitHub."
                ]
            }
        ],
        image: "assets/insight-blog-homepage.jpeg",
        imageAlt: "Insight Blog homepage on desktop",
        screenshots: [
            {
                src: "assets/insight-blog-homepage.jpeg",
                alt: "Insight Blog desktop homepage showing its news and featured-content layout",
                caption: "Homepage — desktop",
                group: "Public home page"
            },
            {
                src: "assets/insight-blog-mobile-homepage.jpeg",
                alt: "Insight Blog homepage displayed on a mobile phone",
                caption: "Homepage — mobile",
                group: "Public pages"
            },
            {
                src: "assets/insight-blog-mobile-news.jpeg",
                alt: "Insight Blog mobile news page with a featured story and news list",
                caption: "News feed — mobile",
                group: "Public pages"
            },
            {
                src: "assets/insight-blog-category-music.jpeg",
                alt: "Insight Blog music category page with featured and recent posts",
                caption: "Category browsing — Music",
                group: "Public pages"
            },
            {
                src: "assets/insight-blog-search-results.jpeg",
                alt: "Insight Blog search results page",
                caption: "Search results",
                group: "Public pages"
            },
            {
                src: "assets/insight-blog-article-detail.jpeg",
                alt: "Insight Blog article page with its content and comments area",
                caption: "Article detail",
                group: "Public pages"
            },
            {
                src: "assets/insight-blog-admin-dashboard.jpeg",
                alt: "Insight Blog administration dashboard with post and visitor statistics",
                caption: "Admin dashboard",
                group: "Admin tools"
            },
            {
                src: "assets/insight-blog-post-management.jpeg",
                alt: "Insight Blog admin screen for creating and managing posts",
                caption: "Post management",
                group: "Admin tools"
            },
            {
                src: "assets/insight-blog-category-management.jpeg",
                alt: "Insight Blog admin screen for managing content categories",
                caption: "Category management",
                group: "Admin tools"
            },
            {
                src: "assets/insight-blog-media-gallery.jpeg",
                alt: "Insight Blog admin media gallery",
                caption: "Media gallery",
                group: "Admin tools"
            }
        ],
        liveUrl: "",
        repositoryUrl: "https://github.com/Joy-dev15/Insight-Blog"
    }
];

// Technology stack content
const technologies = [
    { name: "HTML", description: "Page structure", icon: "html5/html5-original.svg" },
    { name: "CSS", description: "Visual styling", icon: "css3/css3-original.svg" },
    { name: "Bootstrap", description: "Responsive interfaces", icon: "bootstrap/bootstrap-original.svg" },
    { name: "JavaScript", description: "Interactivity and dynamic behaviour", icon: "javascript/javascript-original.svg" },
    { name: "PHP", description: "Server-side development", icon: "php/php-original.svg" },
    { name: "MySQL", description: "Database management", icon: "mysql/mysql-original.svg" }
];

const projectGrid = document.querySelector("#project-grid");
const technologyGrid = document.querySelector("#technology-grid");
const dialog = document.querySelector("#project-dialog");
const dialogClose = document.querySelector(".dialog-close");

// Render project cards and technology cards
function renderProjects() {
    if (!projectGrid) return;

    projects.forEach((project, index) => {
        const card = document.createElement("article");
        card.className = "project-card";
        card.dataset.reveal = "";

        const preview = document.createElement("div");
        preview.className = "project-preview";
        preview.setAttribute("aria-label", project.image ? `${project.title} homepage screenshot` : `${project.title} project preview placeholder`);

        if (project.image) {
            const image = document.createElement("img");
            image.className = "project-preview-image";
            image.src = project.image;
            image.alt = project.imageAlt || `Screenshot of ${project.title}`;
            preview.append(image);
        } else {
            const previewMark = document.createElement("span");
            previewMark.className = "project-preview-mark";
            previewMark.textContent = "</>";

            const previewLabel = document.createElement("span");
            previewLabel.className = "project-preview-label";
            previewLabel.textContent = project.title;

            const previewNote = document.createElement("span");
            previewNote.className = "project-preview-note";
            previewNote.textContent = project.previewNote;

            preview.append(previewMark, previewLabel, previewNote);
        }

        const content = document.createElement("div");
        content.className = "project-card-content";

        const meta = document.createElement("div");
        meta.className = "project-meta";
        const status = document.createElement("span");
        status.className = "project-status";
        const dot = document.createElement("span");
        dot.className = "status-dot";
        dot.setAttribute("aria-hidden", "true");
        status.append(dot, document.createTextNode(` ${project.status}`));
        meta.append(status);

        const title = document.createElement("h3");
        title.textContent = project.title;
        const description = document.createElement("p");
        description.textContent = project.description;

        const footer = document.createElement("div");
        footer.className = "project-card-footer";
        const technology = document.createElement("span");
        technology.className = "project-tech";
        technology.textContent = project.technology;
        const details = document.createElement("button");
        details.className = "details-button";
        details.type = "button";
        details.textContent = "View project";
        details.setAttribute("aria-haspopup", "dialog");
        details.addEventListener("click", () => openProjectDetails(project));
        footer.append(technology, details);

        content.append(meta, title, description, footer);
        card.append(preview, content);
        projectGrid.append(card);
    });
}

function renderTechnologies() {
    if (!technologyGrid) return;

    technologies.forEach((technology) => {
        const card = document.createElement("div");
        card.className = "technology-card";
        const icon = document.createElement("img");
        icon.className = "technology-icon";
        icon.src = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${technology.icon}`;
        icon.alt = "";
        icon.setAttribute("aria-hidden", "true");
        icon.loading = "lazy";
        icon.decoding = "async";
        const name = document.createElement("span");
        name.className = "technology-name";
        name.textContent = technology.name;
        const description = document.createElement("span");
        description.className = "technology-description";
        description.textContent = technology.description;
        card.append(icon, name, description);
        technologyGrid.append(card);
    });
}

// Populate and control the project details dialog
function openProjectDetails(project) {
    if (!dialog || typeof dialog.showModal !== "function") return;
    const title = dialog.querySelector("#dialog-title");
    const story = dialog.querySelector("#dialog-story");
    const technology = dialog.querySelector("#dialog-technology");
    const status = dialog.querySelector("#dialog-status-text");
    const links = dialog.querySelector("#dialog-links");
    const gallery = dialog.querySelector("#dialog-gallery");

    if (title) title.textContent = project.title;
    if (technology) technology.textContent = project.technology;
    if (status) status.textContent = project.status.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
    if (story) {
        story.replaceChildren();
        (project.story || []).forEach((section) => {
            const storySection = document.createElement("section");
            storySection.className = "dialog-story-section";

            const heading = document.createElement("h3");
            heading.textContent = section.heading;
            storySection.append(heading);

            (section.paragraphs || []).forEach((text) => {
                const paragraph = document.createElement("p");
                paragraph.textContent = text;
                storySection.append(paragraph);
            });

            if (section.features) {
                const featureList = document.createElement("ul");
                featureList.className = "dialog-feature-list";
                section.features.forEach((feature) => {
                    const item = document.createElement("li");
                    const featureTitle = document.createElement("strong");
                    featureTitle.textContent = feature.title;
                    const featureDescription = document.createElement("p");
                    featureDescription.textContent = feature.description;
                    item.append(featureTitle, featureDescription);
                    featureList.append(item);
                });
                storySection.append(featureList);
            }

            story.append(storySection);
        });
    }
    if (gallery) {
        gallery.replaceChildren();
        let previousGroup = "";
        let screenshotIndex = 0;
        (project.screenshots || []).forEach((screenshot) => {
            if (screenshot.group && screenshot.group !== previousGroup) {
                const heading = document.createElement("h3");
                heading.className = "dialog-gallery-heading";
                heading.textContent = screenshot.group;
                gallery.append(heading);
                previousGroup = screenshot.group;
            }

            const figure = document.createElement("figure");
            figure.className = screenshotIndex === 0 ? "dialog-screenshot is-featured" : "dialog-screenshot";
            screenshotIndex += 1;

            const image = document.createElement("img");
            image.src = screenshot.src;
            image.alt = screenshot.alt;
            image.loading = "lazy";
            image.decoding = "async";

            const caption = document.createElement("figcaption");
            caption.textContent = screenshot.caption;

            figure.append(image, caption);
            gallery.append(figure);
        });
    }
    if (links) {
        links.replaceChildren();
        [
            { label: "View live project", url: project.liveUrl },
            { label: "View source code on GitHub", url: project.repositoryUrl }
        ].forEach((item) => {
            if (!item.url) return;
            const link = document.createElement("a");
            link.className = "dialog-link";
            link.href = item.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = item.label;
            links.append(link);
        });
    }
    dialog.showModal();
}

renderProjects();
renderTechnologies();

// Dialog close behavior
if (dialog && dialogClose) {
    dialogClose.addEventListener("click", () => dialog.close());
    dialog.addEventListener("cancel", (event) => {
        event.preventDefault();
        dialog.close();
    });
    dialog.addEventListener("click", (event) => {
        const bounds = dialog.getBoundingClientRect();
        const isOutside =
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom;
        if (isOutside) dialog.close();
    });
}

// Mobile navigation behavior
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#main-nav");

if (menuToggle && navLinks) {
    const closeMenu = () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        navLinks.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
        navLinks.classList.toggle("is-open", !isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
        if (
            menuToggle.getAttribute("aria-expanded") === "true" &&
            !event.target.closest(".navigation")
        ) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
            closeMenu();
            menuToggle.focus();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 600) closeMenu();
    });
}

// Update the active navigation item as sections enter view
const navItems = Array.from(document.querySelectorAll(".nav-link"));
const observedSections = navItems
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navItems.forEach((link) => {
                const isActive = link.getAttribute("href") === `#${entry.target.id}`;
                link.classList.toggle("is-active", isActive);
                if (isActive) link.setAttribute("aria-current", "page");
                else link.removeAttribute("aria-current");
            });
        });
    }, { rootMargin: "-35% 0px -55% 0px" });

    observedSections.forEach((section) => sectionObserver.observe(section));
}

// Reveal content as it enters view
const revealElements = document.querySelectorAll("[data-reveal]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => revealObserver.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
}

// Showcase tab selection and keyboard navigation
const tabButtons = Array.from(document.querySelectorAll(".showcase-tab"));
const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));

function selectTab(tabButton, moveFocus) {
    const selectedTab = tabButton.dataset.tab;

    tabButtons.forEach((button) => {
        const isSelected = button === tabButton;
        button.classList.toggle("is-selected", isSelected);
        button.setAttribute("aria-selected", String(isSelected));
        button.tabIndex = isSelected ? 0 : -1;
    });

    tabPanels.forEach((panel) => {
        panel.hidden = panel.dataset.panel !== selectedTab;
    });

    if (moveFocus) tabButton.focus();
}

tabButtons.forEach((button, index) => {
    button.addEventListener("click", () => selectTab(button, false));
    button.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        let nextIndex = index;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabButtons.length;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = tabButtons.length - 1;
        selectTab(tabButtons[nextIndex], true);
    });
});

// Footer year and contact form status
const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());

const formStatus = document.querySelector("#form-status");
const query = new URLSearchParams(window.location.search);
if (formStatus && query.get("sent") === "true") {
    formStatus.textContent = "Message received! Thanks for reaching out. I'll get back to you as soon as I can.";
}

// Animated hero tagline
const typedLine = document.querySelector("#typed-line");
if (typedLine && !prefersReducedMotion) {
    const phrases = [
        "From interfaces to application logic.",
        "From ideas to working products.",
        "Curious about how the pieces connect."
    ];
    let phraseIndex = 0;
    let characterIndex = phrases[0].length;
    let deleting = true;

    const typeNextCharacter = () => {
        const phrase = phrases[phraseIndex];
        characterIndex += deleting ? -1 : 1;
        typedLine.textContent = phrase.slice(0, characterIndex);

        let delay = deleting ? 38 : 65;
        if (characterIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            delay = 350;
        } else if (characterIndex === phrases[phraseIndex].length) {
            deleting = true;
            delay = 1900;
        }

        window.setTimeout(typeNextCharacter, delay);
    };

    window.setTimeout(typeNextCharacter, 2300);
}