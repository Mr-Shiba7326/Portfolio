document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. THEME TOGGLE ---
    const themeBtn = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    const html = document.documentElement;

    // Check local storage
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
        html.setAttribute("data-theme", savedTheme);
        updateIcon(savedTheme);
    }

    themeBtn.addEventListener("click", () => {
        const currentTheme = html.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        html.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        updateIcon(newTheme);
    });

    function updateIcon(theme) {
        if (theme === "light") {
            themeIcon.classList.remove("fa-sun");
            themeIcon.classList.add("fa-moon");
        } else {
            themeIcon.classList.remove("fa-moon");
            themeIcon.classList.add("fa-sun");
        }
    }

    // --- 2. TYPING ANIMATION ---
    const textElement = document.querySelector(".typing-text");
    const roles = ["Web Developer", "Problem Solver", "Enthusiast", "CSE Student"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            textElement.textContent = currentRole.substring(0, charIndex--);
        } else {
            textElement.textContent = currentRole.substring(0, charIndex++);
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500;
        }

        setTimeout(typeEffect, typeSpeed);
    }
    typeEffect();

    // --- 3. SCROLL REVEAL ANIMATION ---
    const sections = document.querySelectorAll(".section");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => observer.observe(section));

    // --- 4. CHATBOT LOGIC ---
    const chatToggle = document.getElementById("chat-toggle");
    const chatWindow = document.getElementById("chat-window");
    const closeChat = document.getElementById("close-chat");
    const sendBtn = document.getElementById("send-btn");
    const userInput = document.getElementById("user-input");
    const chatBody = document.getElementById("chat-body");

    chatToggle.addEventListener("click", () => {
        chatWindow.classList.toggle("active");
    });

    closeChat.addEventListener("click", () => {
        chatWindow.classList.remove("active");
    });

    // Make functions global for inline onclick handlers
    window.sendQuickReply = function(msg) {
        addMessage(msg, 'user-msg');
        processBotResponse(msg);
    };

    function addMessage(text, className) {
        const div = document.createElement("div");
        div.classList.add(className);
        div.textContent = text;
        chatBody.appendChild(div);
        // Scroll to bottom but keep quick replies visible
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function processBotResponse(msg) {
        msg = msg.toLowerCase();
        let response = "";

        if (msg.includes("who") || msg.includes("hi") || msg.includes("hello")) {
            response = "I'm Shiba, a CSE student and web developer who loves building cool things!";
        } else if (msg.includes("skill")) {
            response = "I am proficient in HTML, CSS, JavaScript, SQL, Git, and have strong DSA fundamentals.";
        } else if (msg.includes("project")) {
            response = "Check out the 'Projects' section above! I've built AI chats, E-commerce sites, and Algorithms Visualizers.";
        } else if (msg.includes("contact")) {
            response = "You can email me at shibasundardas96@gmail.com or use the form in the Contact section.";
        } else {
            response = "I'm not sure about that. Try asking about my skills or projects!";
        }

        setTimeout(() => {
            addMessage(response, 'bot-msg');
        }, 600);
    }

    sendBtn.addEventListener("click", () => {
        const msg = userInput.value.trim();
        if (msg) {
            addMessage(msg, 'user-msg');
            userInput.value = "";
            processBotResponse(msg);
        }
    });

    userInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") sendBtn.click();
    });

    // --- 5. PARTICLE BACKGROUND CANVAS ---
    const canvas = document.getElementById("star-canvas");
    const ctx = canvas.getContext("2d");
    
    let particlesArray;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2;
            this.speedX = (Math.random() * 1) - 0.5;
            this.speedY = (Math.random() * 1) - 0.5;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.size > 0.2) this.size -= 0.1;
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.fillStyle = 'white';
            ctx.strokeStyle = 'white';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        for (let i = 0; i < 100; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
            
            // Connect particles
            for (let j = i; j < particlesArray.length; j++) {
                const dx = particlesArray[i].x - particlesArray[j].x;
                const dy = particlesArray[i].y - particlesArray[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(255,255,255, ${1 - distance/100})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                    ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }

    // Resize handling
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    });

    initParticles();
    animateParticles();
});
// --- 6. MOBILE NAVBAR TOGGLE ---
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

