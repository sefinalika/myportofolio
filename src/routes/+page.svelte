<script lang="ts">
  import { onMount } from "svelte";
  import { gsap } from "gsap";
  import { asset } from '$app/paths';
  import {
    Mail,
    Code2,
    GraduationCap,
    Briefcase,
    FileText,
    Menu,
    X,
    ArrowDown,
    Atom,
    Braces,
    Terminal,
  } from "lucide-svelte";

  let activeTab = $state("intro");
  let showAllProjects = $state(false);
  let scrolled = $state(false);
  let activeSection = $state("home");
  let mobileMenu = $state(false);

  const navigation = [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];

  onMount(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", {
        opacity: 0,
        y: 30,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
      });

      gsap.from(".hero-art", {
        opacity: 0,
        x: 50,
        duration: 1.2,
        ease: "power3.out",
      });
    });

    const handleScroll = () => {
      scrolled = window.scrollY > 40;

      const sections = navigation
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);

      let current = "home";

      for (const section of sections) {
        const rect = section!.getBoundingClientRect();

        if (rect.top <= 150) {
          current = section!.id;
        }
      }

      activeSection = current;
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      ctx.revert();
    };
  });

  function closeMenu() {
    mobileMenu = false;
  }
  function handleNavigationClick(id: string) {
    activeSection = id;
    mobileMenu = false;
  }

  // Contact Form
  let contactName = $state("");
  let contactEmail = $state("");
  let contactMessage = $state("");

  let isSending = $state(false);
  let contactStatus = $state("");
  let contactSuccess = $state(false);

  async function handleContactSubmit(event: SubmitEvent) {
    event.preventDefault();

    if (isSending) return;

    isSending = true;
    contactStatus = "";
    contactSuccess = false;

    try {
      const response = await fetch("http://127.0.0.1:8000/api/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          message: contactMessage,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to send message.");
      }

      contactSuccess = true;
      contactStatus = result.message;

      contactName = "";
      contactEmail = "";
      contactMessage = "";
    } catch (error) {
      contactSuccess = false;

      contactStatus =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";
    } finally {
      isSending = false;
    }
  }
</script>

<svelte:head>
  <title>Sefina Lika Shalia | Portfolio</title>
</svelte:head>

<!-- NAVBAR -->
<header class:scrolled class="navbar">
  <div class="nav-container">
    <a href="#home" class="logo" onclick={closeMenu}> &lt;WELCOME/&gt; </a>

    <button
      class="menu-toggle"
      onclick={() => (mobileMenu = !mobileMenu)}
      aria-label="Toggle navigation"
      aria-expanded={mobileMenu}
    >
      {#if mobileMenu}
        <X size={24} />
      {:else}
        <Menu size={24} />
      {/if}
    </button>

    <nav class:open={mobileMenu}>
      {#each navigation as item}
        <a
          href={item.href}
          class:active={activeSection === item.id}
          onclick={() => handleNavigationClick(item.id)}
        >
          {item.label}
        </a>
      {/each}
    </nav>
  </div>
</header>

<main>
  <div class="star-background" aria-hidden="true">
    {#each Array.from({ length: 35 }) as _, i}
      <span
        class="star"
        style={`--x: ${(i * 37) % 100}%; --y: ${(i * 61) % 100}%; --delay: ${(i % 7) * 0.4}s;`}
      >
        ✦
      </span>
    {/each}
  </div>
  <!-- SECTION 1: HOME -->
  <section id="home" class="hero">
    <div class="hero-container">
      <div class="hero-copy">
        <p class="eyebrow">Hey, my name is</p>

        <h1>Sefina Lika Shalia<span>.</span></h1>

        <h2>Junior Web and Application Developer</h2>

        <p class="hero-description">
          I am a web developer passionate about creating beautiful, functional,
          and user-friendly websites while writing clean and maintainable code.
        </p>

        <a href="#projects" class="primary-button"> Projects </a>

        <a href="#about" class="scroll-indicator">
          <ArrowDown size={16} />
          Scroll to explore
        </a>
      </div>

      <!-- HERO ILLUSTRATION -->
      <div class="hero-art">
        <div class="floating-icon html">
          <Code2 size={38} />
          <span>HTML</span>
        </div>

        <div class="floating-icon react">
          <Atom size={42} />
          <span>React</span>
        </div>

        <div class="floating-icon js">
          <Braces size={38} />
          <span>JavaScript</span>
        </div>

        <div class="floating-icon terminal">
          <Terminal size={35} />
          <span>Code</span>
        </div>

        <div class="developer-illustration">
          <img
            src={asset('images/programmer 1.png')}
            alt="Ilustrasi programmer wanita berhijab"
            class="hero-image"
          />
          <!-- Hair -->
          <path
            d="M155 153
                        C125 75 181 34 238 48
                        C305 45 324 112 295 180
                        L282 241 L154 239 Z"
            stroke="#D64F68"
            stroke-width="5"
          />

          <!-- Head -->
          <path
            d="M173 129
                        C173 83 204 66 237 77
                        C271 87 279 119 265 158
                        C254 191 231 211 207 194
                        C185 182 172 156 173 129Z"
            stroke="#F7F0EB"
            stroke-width="5"
          />

          <!-- Hair detail -->
          <path
            d="M176 111
                        C194 98 197 69 218 62
                        C245 51 276 83 280 112"
            stroke="#D64F68"
            stroke-width="5"
          />

          <!-- Body -->
          <path
            d="M178 195
                        C143 212 122 242 126 300
                        L288 300
                        C288 244 269 211 241 197"
            stroke="#F7F0EB"
            stroke-width="6"
          />

          <!-- Arm -->
          <path
            d="M158 225
                        C130 250 133 278 161 282
                        M255 218
                        C281 238 283 264 259 279"
            stroke="#D64F68"
            stroke-width="7"
            stroke-linecap="round"
          />

          <!-- Laptop -->
          <rect
            x="101"
            y="255"
            width="238"
            height="151"
            rx="14"
            stroke="#F7F0EB"
            stroke-width="7"
          />

          <path
            d="M91 406 H349 L366 418 H73 Z"
            stroke="#D64F68"
            stroke-width="5"
            stroke-linejoin="round"
          />

          <path
            d="M173 291 L199 316 L173 341
                        M215 341 L242 291"
            stroke="#F7F0EB"
            stroke-width="5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />

          <!-- Decorative chair -->
          <path
            d="M116 286
                        C61 263 44 307 67 337
                        C86 363 107 369 111 387"
            stroke="#D64F68"
            stroke-width="6"
          />

          <path
            d="M324 286
                        C377 262 397 303 377 337
                        C358 365 341 370 336 389"
            stroke="#D64F68"
            stroke-width="6"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- SECTION 2: ABOUT -->
  <section id="about" class="about-section">
    <div class="about-card">
      <h2>About me</h2>

      <div class="about-tabs">
        <button
          class:tab-active={activeTab === "intro"}
          onclick={() => (activeTab = "intro")}
        >
          Intro
        </button>

        <button
          class:tab-active={activeTab === "education"}
          onclick={() => (activeTab = "education")}
        >
          Education
        </button>

        <button
          class:tab-active={activeTab === "work"}
          onclick={() => (activeTab = "work")}
        >
          Work History
        </button>
      </div>

      <div class="tab-content">
        {#if activeTab === "intro"}
          <div class="tab-icon">
            <Code2 size={28} />
          </div>

          <p>
            Hello! My name is
            <strong>Sefina Lika Shalia</strong>. I am a junior web developer who
            enjoys creating functional and user-friendly digital experiences.
          </p>

          <p>
            I have experience working with web development technologies,
            including HTML, CSS, JavaScript, PHP, and Laravel. I enjoy learning
            new technologies and turning ideas into practical applications.
          </p>

          <p>
            I am always excited to improve my skills, collaborate with others,
            and contribute to meaningful projects.
          </p>
        {:else if activeTab === "education"}
          <div class="tab-icon">
            <GraduationCap size={28} />
          </div>

          <div class="timeline-item">
            <h3>Politeknik IDN Bogor</h3>
            <span>2024 – Present</span>
            <p>Diploma IV / Rekayasa Perangkat Lunak.</p>
            <p>
              Learning software development, programming, and application
              engineering.
            </p>
          </div>
        {:else if activeTab === "work"}
          <div class="tab-icon">
            <Briefcase size={28} />
          </div>

          <div class="timeline-item">
            <h3>PT DGA — Web Developer Intern</h3>
            <span>Internship</span>
            <p>
              Worked on website interfaces and application development projects.
            </p>
            <p>Projects included GoKang, KliknClean, and MathQuiz.</p>
          </div>
          <div class="timeline-item">
            <h3>Al-Amanah Elementary School</h3>
            <span>Internship</span>
            <p>
              Taught general education subjects to elementary school students,
              supporting their academic development and learning progress.
            </p>
            <p>
              Projects included attendance management website and Si Bakat
              Hebat.
            </p>
          </div>
        {/if}
      </div>

    <a
  href={asset('documents/sefina-cv.pdf')}
  class="resume-button"
  download="Sefina-Lika-Shalia-CV.pdf"
>
  <FileText size={17} />
  Resume PDF
</a>
    </div>
  </section>

  <!-- SECTION 3: SKILLS -->
  <section id="skills" class="skills-section">
    <h2 class="section-title">Skills</h2>

    <div class="skills-container">
      {#each [{ name: "HTML5", icon: "https://cdn.simpleicons.org/html5/E34F26" }, { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" }, { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" }, { name: "PHP", icon: "https://cdn.simpleicons.org/php/777BB4" }, { name: "Laravel", icon: "https://cdn.simpleicons.org/laravel/FF2D20" }, { name: "React.js", icon: "https://cdn.simpleicons.org/react/61DAFB" }, { name: "React Native", icon: "https://cdn.simpleicons.org/react/61DAFB" }, { name: "Expo", icon: "https://cdn.simpleicons.org/expo/000020" }, { name: "Flutter", icon: "https://cdn.simpleicons.org/flutter/02569B" }, { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032" }, { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4" }, { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1" }, { name: "Bootstrap", icon: "https://cdn.simpleicons.org/bootstrap/7952B3" }, { name: "SvelteKit", icon: "https://cdn.simpleicons.org/svelte/FF3E00" }] as skill}
        <div class="skill-card">
          <div class="skill-icon">
            <img src={skill.icon} alt={`${skill.name} logo`} />
          </div>
          <span>{skill.name}</span>
        </div>
      {/each}
    </div>
  </section>

  <!-- SECTION 4: PROJECTS -->
  <section id="projects" class="projects-section">
    <h2 class="section-title">Projects</h2>

    <div class="projects-container">
      <!-- PROJECT 1 -->
      <article class="project-card">
        <div class="project-number">1</div>

        <div class="project-preview">
          <img
            src={asset('images/sibakathebat.png')}
            alt="Nusantara website project preview"
          />
        </div>

        <div class="project-info">
          <h3>Si Bakat Hebat</h3>

          <p>
            This website is a digital platform that showcases the richness of
            the Indonesian archipelago, from its natural beauty and cultural
            diversity to the traditional cuisine of various regions across
            Indonesia. It was developed using Laravel and Bootstrap, with PHP as
            its primary programming language.
          </p>

          <div class="project-tags">
            <span>Laravel</span>
            <span>PHP</span>
            <span>SQLite</span>
          </div>

          <div class="project-buttons">
            <a
              href="https://github.com/sefinalika/SiBakatHebat.git"
              target="_blank"
              rel="noopener noreferrer"
              class="project-button"
            >
              Source Code
            </a>
          </div>
        </div>
      </article>

      <!-- PROJECT 2 -->
      <article class="project-card">
        <div class="project-number">2</div>

        <div class="project-preview">
          <img
            src={asset('images/appTicketing.png')}
            alt="Attendance website project preview"
          />
        </div>

        <div class="project-info">
          <h3>Ticketing application</h3>

          <p>
            A digital system designed to facilitate ticket creation and
            management processes. It was developed using the Flutter and Laravel
            frameworks, with Dart and PHP as its programming languages.
          </p>

          <!-- <div class="project-tags">
            <span>Web Development</span>
            <span>PHP</span>
            <span>Database</span>
          </div> -->
        </div>
      </article>

      <!-- PROJECT 3 -->
      <article class="project-card">
        <div class="project-number">3</div>

        <div class="project-preview">
          <img
            src={asset('images/ecommerce.png')}
            alt="ecommerce application project preview"
          />
        </div>

        <div class="project-info">
          <h3>E-commerce website</h3>

          <p>
            A digital platform that showcases a variety of products for users to
            explore. With a responsive interface and appealing design, the
            website makes it easy for users to discover products across
            different categories. It was developed using the Laravel and
            Bootstrap frameworks, with PHP as its programming language.
          </p>

          <!-- <div class="project-tags">
            <span>React Native</span>
            <span>Expo</span>
            <span>JavaScript</span>
          </div> -->
        </div>
      </article>

      <!-- PROJECT 4 -->

      {#if showAllProjects}
        <!-- PROJECT 4 -->
        <article class="project-card">
          <div class="project-number">4</div>

          <div class="project-preview">
            <img
              src={asset('images/pengaduan web.png')}
              alt="pengaduan application project preview"
            />
          </div>

          <div class="project-info">
            <h3>Complaint Management Website</h3>

            <p>
              pemrograman PHP. This website is a digital platform that provides
              public complaint services, allowing users to submit and report
              issues through an accessible online system. It was developed using
              the Laravel and Bootstrap frameworks, with PHP as its programming
              language.
            </p>

            <!-- <div class="project-tags">
              <span>Application Development</span>
              <span>UI Design</span>
            </div> -->
          </div>
        </article>
        <article class="project-card">
          <div class="project-number">5</div>

          <div class="project-preview">
            <img src={asset('images/sigapp.png')} alt="sigap website project preview" />
          </div>

          <div class="project-info">
            <h3>Complaint Management Application</h3>

            <p>
              A digital system designed to facilitate ticket creation and
              management. It was developed using the Flutter and Laravel
              frameworks, with Dart and PHP as its programming languages.
            </p>

            <!-- <div class="project-tags">
              <span>Application Development</span>
              <span>UI Design</span>
            </div> -->
          </div>
        </article>
        <article class="project-card">
          <div class="project-number">6</div>

          <div class="project-preview">
            <img
              src={asset('images/superprof.png')}
              alt="super application project preview"
            />
          </div>

          <div class="project-info">
            <h3>Learning Platform</h3>

            <p>
              This website is a digital learning platform designed to provide
              users with access to educational materials and online learning
              resources. It was developed using React.js as its primary
              JavaScript library.
            </p>

            <!-- <div class="project-tags">
              <span>Application Development</span>
              <span>UI Design</span>
            </div> -->
          </div>
        </article>
        <article class="project-card">
          <div class="project-number">7</div>

          <div class="project-preview">
            <img
              src={asset('images/kliknclean.png')}
              alt="kebersihan application project preview"
            />
          </div>

          <div class="project-info">
            <h3>Cleaning Services Platform</h3>

            <p>
              This website is a digital platform that provides cleaning
              services, allowing users to explore available services and access
              cleaning solutions through an easy-to-use online system. It was
              developed using the Laravel framework and SQLite database, with
              PHP as its programming language.
            </p>

            <!-- <div class="project-tags">
              <span>Application Development</span>
              <span>UI Design</span>
            </div> -->
          </div>
        </article>
        <article class="project-card">
          <div class="project-number">8</div>

          <div class="project-preview">
            <img
              src={asset('images/gokang.png')}
              alt="gokang application project preview"
            />
          </div>

          <div class="project-info">
            <h3>Construction Worker Service Platform</h3>

            <p>
              This platform is a digital service application designed to connect
              customers with skilled construction workers, making it easier to
              find and access various building and renovation services. It was
              developed using React Native and Expo.
            </p>

            <!-- <div class="project-tags">
              <span>Application Development</span>
              <span>UI Design</span>
            </div> -->
          </div>
        </article>
        <article class="project-card">
          <div class="project-number">9</div>

          <div class="project-preview">
            <img
              src={asset('images/koobits.jpg')}
              alt="koobits application project preview"
            />
          </div>

          <div class="project-info">
            <h3>Learning Platform</h3>

            <p>
              KooBits is a digital learning platform designed to support
              students in developing their knowledge and skills through
              interactive educational content and engaging learning activities.
            </p>

            <!-- <div class="project-tags">
              <span>Application Development</span>
              <span>UI Design</span>
            </div> -->
          </div>
        </article>
      {/if}
    </div>

    <div class="all-projects-wrapper">
      <button
        class="all-projects-button"
        onclick={() => (showAllProjects = !showAllProjects)}
      >
        {showAllProjects ? "Show Less" : "All Projects"}
        <span>{showAllProjects ? "↑" : "→"}</span>
      </button>
    </div>
  </section>

  <!-- SECTION 5: CONTACT -->
  <section id="contact" class="contact-section">
    <div class="contact-container">
      <div class="contact-heading">
        <span class="contact-eyebrow">GET IN TOUCH</span>
        <h2>Let's Work Together</h2>
        <p>
          Have a project in mind or just want to say hello? Feel free to send me
          a message!
        </p>
      </div>

      <div class="contact-card">
        <div class="contact-card-heading">
          <div class="contact-icon">
            <Mail size={26} />
          </div>

          <h3>Send Me a Message</h3>
          <p>I'd love to hear from you.</p>
        </div>

        <form onsubmit={handleContactSubmit}>
          <div class="form-group">
            <label for="name">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              bind:value={contactName}
              required
            />
          </div>

          <div class="form-group">
            <label for="email">Your Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              bind:value={contactEmail}
              required
            />
          </div>

          <div class="form-group">
            <label for="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Write your message here..."
              bind:value={contactMessage}
              required></textarea>
          </div>

          {#if contactStatus}
            <p
              class:success-message={contactSuccess}
              class:error-message={!contactSuccess}
            >
              {contactStatus}
            </p>
          {/if}

          <button type="submit" class="contact-submit" disabled={isSending}>
            {isSending ? "Sending..." : "Send Message"}
            <Mail size={17} />
          </button>
        </form>
      </div>
    </div>
  </section>
</main>

<!-- FOOTER -->
<footer>
  <p>
    Copyright © {new Date().getFullYear()}
    Sefina Lika Shalia. All Rights Reserved.
  </p>

  <div class="footer-socials">
    <a
      href="https://github.com/likaja1"
      aria-label="GitHub"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.52.4.35.75 1.03.75 2.08v3.09c0 .3.2.65.76.54A11.1 11.1 0 0 0 12 .9Z"
        />
      </svg>
    </a>
    <a
      href="https://www.linkedin.com/in/lika-ss-b99026316/"
      aria-label="LinkedIn"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452z"
        />
      </svg>
    </a>
    <a href="mailto:sefinalika@gmail.com" aria-label="Email">
      <Mail size={19} />
    </a>
  </div>
</footer>

<style>
  :global(body) {
    background: #b7d0cc;
  }

  .star-background {
    position: fixed;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 0;
  }

  .star {
    position: absolute;
    left: var(--x);
    top: var(--y);
    color: #f7f0eb;
    font-size: 8px;
    opacity: 0.65;
    animation: twinkle 3s ease-in-out infinite;
    animation-delay: var(--delay);
  }

  @keyframes twinkle {
    0%,
    100% {
      opacity: 0.2;
      transform: scale(0.7);
    }

    50% {
      opacity: 0.9;
      transform: scale(1.2);
    }
  }

  .navbar,
  main {
    position: relative;
    z-index: 1;
  }

  /* NAVBAR */

  .navbar {
    position: fixed;
    inset: 0 0 auto;
    z-index: 100;
    height: 76px;
    background: transparent;
    transition:
      background 0.3s,
      box-shadow 0.3s;
  }

  .navbar.scrolled {
    background: #b7d0cc;
    box-shadow: 0 4px 15px rgba(65, 43, 35, 0.15);
  }

  .nav-container {
    max-width: 1200px;
    height: 100%;
    margin: auto;
    padding: 0 35px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .logo {
    color: #d64f68;
    font-size: 21px;
    font-weight: 700;
  }

  nav {
    display: flex;
    gap: 35px;
  }

  nav a {
    position: relative;
    color: white;
    font-size: 15px;
    font-weight: 600;
    padding: 10px 0;
  }

  nav a::after {
    content: "";
    position: absolute;
    bottom: 3px;
    left: 0;
    width: 0;
    height: 2px;
    background: #d64f68;
    transition: width 0.3s;
  }

  nav a:hover::after,
  nav a.active::after {
    width: 100%;
  }

  .menu-toggle {
    display: none;
    border: 0;
    background: transparent;
    color: white;
  }

  /* HERO */

  .hero {
    min-height: 620px;
    padding: 125px 35px 50px;
    position: relative;
    overflow: hidden;
  }

  .hero-container {
    max-width: 1150px;
    min-height: 460px;
    margin: auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 35px;
  }

  .hero-copy {
    position: relative;
    z-index: 2;
  }

  .eyebrow {
    color: white;
    font-size: 15px;
  }

  .hero h1 {
    font-size: clamp(32px, 4vw, 49px);
    margin: 8px 0;
    line-height: 1.2;
  }

  .hero h1 span {
    color: white;
  }

  .hero h2 {
    font-family: "Poppins", sans-serif;
    font-size: 19px;
    color: white;
    font-weight: 500;
    margin-bottom: 20px;
  }

  .hero-description {
    max-width: 490px;
    color: white;
    line-height: 1.8;
    font-size: 14px;
  }

  .primary-button,
  .resume-button {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    gap: 9px;
    color: #d64f68;
    border: 1px solid #d64f68;
    padding: 11px 38px;
    margin-top: 35px;
    font-family: "Playfair Display", serif;
    font-weight: 700;
    box-shadow: 0 3px 8px rgba(60, 35, 30, 0.12);
    transition: 0.3s;
  }

  .primary-button:hover,
  .resume-button:hover {
    background: #d64f68;
    color: white;
    transform: translateY(-3px);
  }

  .scroll-indicator {
    display: flex;
    align-items: center;
    gap: 8px;
    color: white;
    font-size: 12px;
    margin-top: 30px;
  }

  /* HERO ART */

  .hero-art {
    position: relative;
    min-height: 420px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .developer-illustration {
    width: min(100%, 410px);
    filter: drop-shadow(0 15px 12px rgba(80, 50, 40, 0.16));
  }

  .floating-icon {
    position: absolute;
    z-index: 2;
    width: 65px;
    height: 75px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: #f7e6d8;
    background: rgba(255, 255, 255, 0.13);
    border-radius: 13px;
    box-shadow: 8px 12px 15px rgba(70, 45, 35, 0.18);
    animation: floating 3s ease-in-out infinite;
  }

  .floating-icon span {
    font-size: 9px;
    margin-top: 3px;
  }

  .html {
    top: 5%;
    left: 10%;
  }

  .react {
    top: 0;
    right: 10%;
    animation-delay: 0.7s;
  }

  .js {
    top: 43%;
    left: 0;
    animation-delay: 1.1s;
  }

  .terminal {
    top: 38%;
    right: 0;
    animation-delay: 0.4s;
  }

  @keyframes floating {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-18px);
    }
  }

  /* ABOUT */

  .about-section {
    padding: 30px 25px 60px;
    scroll-margin-top: 90px;
  }

  .about-card {
    max-width: 850px;
    margin: auto;
    padding: 45px 65px;
    border-radius: 9px;
    background: #f7f0eb;
    box-shadow: 0 8px 22px rgba(60, 40, 30, 0.08);
    text-align: center;
  }

  .about-card > h2,
  .placeholder-section h2 {
    font-size: 32px;
    margin-bottom: 28px;
  }

  .about-tabs {
    display: flex;
    justify-content: center;
    gap: 28px;
    margin-bottom: 25px;
  }

  .about-tabs button {
    position: relative;
    border: none;
    background: none;
    color: #66534c;
    font-size: 14px;
    padding-bottom: 9px;
  }

  .about-tabs button::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    height: 2px;
    width: 0;
    background: #d64f68;
    transition: 0.3s;
  }

  .about-tabs button.tab-active {
    color: #d64f68;
  }

  .about-tabs button.tab-active::after {
    width: 100%;
  }

  .tab-content {
    min-height: 185px;
    text-align: left;
    font-size: 13px;
    line-height: 1.8;
    color: #38302c;
  }

  .tab-content p {
    margin-bottom: 9px;
  }

  .tab-content strong {
    color: #d64f68;
  }

  .tab-icon {
    display: none;
  }

  .timeline-item h3 {
    font-size: 21px;
    margin-bottom: 5px;
  }

  .timeline-item span {
    display: block;
    color: #d64f68;
    font-size: 12px;
    margin-bottom: 12px;
  }

  .resume-button {
    margin-top: 20px;
    padding: 10px 28px;
    background: transparent;
  }

  /* SECTION TITLES */

  .section-title {
    text-align: center;
    color: #d64f68;
    font-size: 32px;
    margin-bottom: 35px;
  }

  /* SKILLS SECTION */

  .skills-section {
    padding: 45px 25px 65px;
    scroll-margin-top: 90px;
  }

  .skills-container {
    max-width: 850px;
    margin: auto;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
  }

  .skill-card {
    width: 88px;
    height: 105px;
    padding: 12px 8px;
    box-sizing: border-box;
    border: 2px solid #d64f68;
    border-radius: 9px;
    background: rgba(247, 240, 235, 0.18);
    box-shadow: 4px 7px 12px rgba(60, 40, 30, 0.13);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 9px;
    transition:
      transform 0.3s ease,
      background 0.3s ease,
      box-shadow 0.3s ease;
  }

  .skill-card:hover {
    transform: translateY(-9px);
    background: #f7f0eb;
    box-shadow: 0 10px 18px rgba(60, 40, 30, 0.2);
  }

  .skill-icon {
    width: 43px;
    height: 43px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .skill-icon img {
    width: 38px;
    height: 38px;
    object-fit: contain;
    transition: transform 0.3s ease;
  }

  .skill-card:hover .skill-icon img {
    transform: scale(1.15);
  }

  .skill-card span {
    color: #f7f0eb;
    font-size: 11px;
    font-weight: 600;
    text-align: center;
  }

  .skill-card:hover span {
    color: #d64f68;
  }

  /* PROJECTS SECTION */

  .projects-section {
    padding: 35px 25px 65px;
    scroll-margin-top: 90px;
  }

  .projects-container {
    max-width: 850px;
    margin: auto;
    display: flex;
    flex-direction: column;
    gap: 28px;
  }

  .project-card {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 25px;
    padding: 12px;
    border: 2px solid #d64f68;
    border-radius: 9px;
    background: rgba(247, 240, 235, 0.15);
    box-shadow: 5px 9px 18px rgba(60, 40, 30, 0.14);
    transition:
      transform 0.3s ease,
      box-shadow 0.3s ease;
  }

  .project-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 22px rgba(60, 40, 30, 0.2);
  }

  /* PROJECT NUMBER */

  .project-number {
    position: absolute;
    top: -16px;
    left: -16px;
    width: 43px;
    height: 43px;
    border-radius: 50%;
    background: #d64f68;
    color: #f7f0eb;
    border: 3px solid #c9aa91;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: "Playfair Display", serif;
    font-size: 25px;
    font-weight: 700;
    z-index: 3;
  }

  /* PROJECT IMAGE PREVIEW */

  .project-preview {
    width: 100%;
    height: 220px;
    overflow: hidden;
    border-radius: 7px;
    background: #f7f0eb;
    position: relative;
  }

  .project-preview img {
    display: block;
    width: 100%;
    height: auto;
    min-height: 100%;
    object-fit: cover;
    object-position: top;
    transition: transform 5s ease-in-out;
  }

  .project-card:hover .project-preview img {
    transform: translateY(calc(-100% + 220px));
  }

  /* PROJECT DESCRIPTION */

  .project-info {
    padding: 8px 5px;
    text-align: center;
  }

  .project-info h3 {
    color: #d64f68;
    font-family: "Playfair Display", serif;
    font-size: 21px;
    margin-bottom: 12px;
  }

  .project-info p {
    color: #fff;
    font-size: 12px;
    line-height: 1.7;
    text-align: left;
    margin-bottom: 13px;
  }

  /* PROJECT TECHNOLOGY TAGS */

  .project-tags {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px;
    margin: 12px 0;
  }

  .project-tags span {
    color: #fff;
    font-size: 10px;
    padding: 5px 9px;
    border: 1px solid rgba(247, 240, 235, 0.65);
    border-radius: 20px;
    background: rgba(247, 240, 235, 0.12);
  }

  /* PROJECT BUTTONS */

  .project-buttons {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 13px;
  }

  .project-button {
    min-width: 115px;
    padding: 8px 15px;
    border: 1px solid #d64f68;
    border-radius: 3px;
    color: #d64f68;
    font-family: "Playfair Display", serif;
    font-size: 12px;
    font-weight: 600;
    text-align: center;
    transition: 0.3s;
  }

  .project-button:hover {
    background: #d64f68;
    color: white;
    transform: translateY(-2px);
  }

  /* ALL PROJECTS BUTTON */

  .all-projects-wrapper {
    display: flex;
    justify-content: center;
    margin-top: 35px;
  }

  .all-projects-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    min-width: 170px;
    padding: 12px 25px;
    border: 1px solid #d64f68;
    border-radius: 5px;
    background: transparent;
    color: #d64f68;
    font-family: "Playfair Display", serif;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 4px 10px rgba(60, 40, 30, 0.12);
    transition: all 0.3s ease;
  }

  .all-projects-button:hover {
    background: #d64f68;
    color: white;
    transform: translateY(-4px);
    box-shadow: 0 7px 15px rgba(60, 40, 30, 0.18);
  }

  .all-projects-button span {
    font-size: 18px;
  }

  /* SKILLS & PROJECTS MOBILE */

  @media (max-width: 768px) {
    .skills-section {
      padding: 35px 20px 50px;
    }

    .skills-container {
      gap: 12px;
    }

    .skill-card {
      width: 78px;
      height: 95px;
    }

    .projects-section {
      padding: 35px 20px 55px;
    }

    .project-card {
      grid-template-columns: 1fr;
      gap: 15px;
      padding: 12px;
    }

    .project-preview {
      height: 210px;
    }

    .project-card:hover .project-preview img {
      transform: translateY(calc(-100% + 210px));
    }

    .project-info {
      padding: 8px;
    }

    .project-info h3 {
      font-size: 19px;
    }

    .project-info p {
      font-size: 13px;
    }
  }

  @media (max-width: 400px) {
    .section-title {
      font-size: 28px;
    }

    .skills-container {
      gap: 9px;
    }

    .skill-card {
      width: 73px;
      height: 90px;
    }

    .project-preview {
      height: 180px;
    }

    .project-card:hover .project-preview img {
      transform: translateY(calc(-100% + 180px));
    }
  }

  /* CONTACT SECTION */

  .contact-section {
    padding: 75px 25px 90px;
    scroll-margin-top: 90px;
  }

  .contact-container {
    max-width: 850px;
    margin: auto;
  }

  .contact-heading {
    text-align: center;
    margin-bottom: 35px;
  }

  .contact-eyebrow {
    color: #d64f68;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 3px;
  }

  .contact-heading h2 {
    font-size: 34px;
    margin: 12px 0;
    color: white;
  }

  .contact-heading p {
    color: white;
    font-size: 14px;
    line-height: 1.8;
  }

  .contact-card {
    max-width: 650px;
    margin: auto;
    padding: 40px 50px;
    background: #f7f0eb;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(60, 40, 30, 0.12);
  }

  .contact-card-heading {
    text-align: center;
    margin-bottom: 30px;
  }

  .contact-icon {
    width: 55px;
    height: 55px;
    margin: 0 auto 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(214, 79, 104, 0.12);
    color: #d64f68;
    border-radius: 50%;
  }

  .contact-card-heading h3 {
    font-size: 23px;
    color: #38302c;
    margin-bottom: 7px;
  }

  .contact-card-heading p {
    color: #88766e;
    font-size: 13px;
  }

  .contact-card form {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .form-group label {
    font-size: 13px;
    font-weight: 600;
    color: #51413b;
  }

  .form-group input,
  .form-group textarea {
    width: 100%;
    padding: 13px 15px;
    border: 1px solid #e4d5cc;
    border-radius: 7px;
    background: white;
    color: #38302c;
    font-family: inherit;
    font-size: 13px;
    outline: none;
    transition: 0.3s;
    box-sizing: border-box;
  }

  .form-group input:focus,
  .form-group textarea:focus {
    border-color: #d64f68;
    box-shadow: 0 0 0 3px rgba(214, 79, 104, 0.1);
  }

  .form-group textarea {
    resize: vertical;
  }

  .contact-submit {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 14px;
    border: none;
    border-radius: 7px;
    background: #d64f68;
    color: white;
    font-family: inherit;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.3s;
  }

  .contact-submit:hover {
    background: #bd4059;
    transform: translateY(-3px);
  }

  /* CONTACT MOBILE */

  @media (max-width: 768px) {
    .contact-section {
      padding: 55px 20px 65px;
    }

    .contact-heading h2 {
      font-size: 28px;
    }

    .contact-card {
      padding: 30px 22px;
    }

    .contact-card-heading h3 {
      font-size: 20px;
    }
  }

  .success-message {
    color: #22c55e;
    margin-top: 12px;
    font-size: 14px;
  }

  .error-message {
    color: #ef4444;
    margin-top: 12px;
    font-size: 14px;
  }

  .contact-submit:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  /* FOOTER */

  footer {
    min-height: 75px;
    padding: 20px 30px;
    background: #d64f68;
    color: white;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
  }

  footer p {
    font-size: 12px;
  }

  .footer-socials {
    display: flex;
    gap: 15px;
  }

  .footer-socials a {
    display: flex;
    transition: transform 0.3s;
  }

  .footer-socials a:hover {
    transform: translateY(-4px);
  }

  /* MOBILE */

  @media (max-width: 768px) {
    .nav-container {
      padding: 0 22px;
    }

    .menu-toggle {
      display: block;
    }

    nav {
      display: none;
      position: absolute;
      top: 76px;
      left: 0;
      width: 100%;
      padding: 20px;
      background: #c9aa91;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      box-shadow: 0 8px 12px rgba(50, 30, 20, 0.12);
    }

    nav.open {
      display: flex;
    }

    .hero {
      padding: 120px 25px 30px;
    }

    .hero-container {
      grid-template-columns: 1fr;
      text-align: center;
    }

    .hero-description {
      margin: auto;
    }

    .scroll-indicator {
      justify-content: center;
    }

    .hero-art {
      min-height: 350px;
    }

    .developer-illustration {
      width: 320px;
    }

    .about-card {
      padding: 35px 22px;
    }

    .about-tabs {
      gap: 18px;
    }

    .about-tabs button {
      font-size: 12px;
    }

    .tab-content {
      min-height: 220px;
    }

    footer {
      flex-direction: column;
      text-align: center;
    }
  }

  @media (max-width: 400px) {
    .hero h1 {
      font-size: 31px;
    }

    .floating-icon {
      width: 52px;
      height: 60px;
    }
  }
</style>
