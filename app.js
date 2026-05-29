/* -------------------------------------------------------------
   🔮 MANDNIVERSE PORTAL JAVASCRIPT - ANIMATIONS & INTERACTIONS
------------------------------------------------------------- */

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
    initCustomCursor();
    initParticleSystem();
    initMobileNav();
    initGSAPAnimations();
    initVedicOracle();
    initMythologyQuiz();
    initNewsletter();
});

/* ==========================================================================
   1. Custom Cursor Tracking
   ========================================================================== */
function initCustomCursor() {
    const cursor = document.querySelector(".custom-cursor");
    const follower = document.querySelector(".custom-cursor-follower");
    
    if (!cursor || !follower) return;

    let mouseX = 0, mouseY = 0;
    let followX = 0, followY = 0;

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
    });

    // Smooth following motion using animation loop
    function updateFollower() {
        // Linear interpolation
        followX += (mouseX - followX) * 0.15;
        followY += (mouseY - followY) * 0.15;
        
        follower.style.left = `${followX}px`;
        follower.style.top = `${followY}px`;
        
        requestAnimationFrame(updateFollower);
    }
    updateFollower();

    // Hover effect binders
    const hoverElements = document.querySelectorAll("a, button, .oracle-card, .quiz-option, .social-icon, .btn");
    hoverElements.forEach(el => {
        el.addEventListener("mouseenter", () => {
            cursor.classList.add("hovered");
            follower.classList.add("hovered");
        });
        el.addEventListener("mouseleave", () => {
            cursor.classList.remove("hovered");
            follower.classList.remove("hovered");
        });
    });
}

/* ==========================================================================
   2. Canvas Particle Starry System
   ========================================================================== */
function initParticleSystem() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let particles = [];
    const maxParticles = 65;
    
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2.5 + 0.5;
            this.speedX = Math.random() * 0.3 - 0.15;
            this.speedY = Math.random() * -0.4 - 0.1; // Upward drift
            this.alpha = Math.random() * 0.5 + 0.15;
            this.fadeSpeed = Math.random() * 0.005 + 0.002;
            
            // Saffron/Gold color palette
            const hues = [28, 36, 42]; // Saffron, amber, gold
            this.hue = hues[Math.floor(Math.random() * hues.length)];
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.alpha -= this.fadeSpeed;

            // Out of bounds or faded out -> reset
            if (this.y < -10 || this.x < -10 || this.x > width + 10 || this.alpha <= 0) {
                this.reset();
                this.y = height + 10; // start at the bottom again
            }
        }

        draw() {
            ctx.save();
            ctx.shadowBlur = this.size * 3;
            ctx.shadowColor = `hsla(${this.hue}, 95%, 55%, ${this.alpha})`;
            ctx.fillStyle = `hsla(${this.hue}, 95%, 65%, ${this.alpha})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    // Populate particles
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // Add subtle cosmic dark background mesh
        ctx.fillStyle = "rgba(7, 7, 10, 0.05)";
        ctx.fillRect(0, 0, width, height);

        // Draw and update particles
        particles.forEach((p) => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

/* ==========================================================================
   3. Mobile Navigation Menu Toggle
   ========================================================================== */
function initMobileNav() {
    const toggle = document.querySelector(".mobile-nav-toggle");
    const drawer = document.querySelector(".mobile-drawer");
    const links = document.querySelectorAll(".mobile-link");

    if (!toggle || !drawer) return;

    toggle.addEventListener("click", () => {
        drawer.classList.toggle("open");
        toggle.classList.toggle("active");
        
        // Animated hamburger morphing
        const bars = toggle.querySelectorAll(".bar");
        if (drawer.classList.contains("open")) {
            bars[0].style.transform = "rotate(45deg) translate(5px, 6px)";
            bars[1].style.opacity = "0";
            bars[2].style.transform = "rotate(-45deg) translate(5px, -6px)";
        } else {
            bars[0].style.transform = "none";
            bars[1].style.opacity = "1";
            bars[2].style.transform = "none";
        }
    });

    links.forEach(link => {
        link.addEventListener("click", () => {
            drawer.classList.remove("open");
            toggle.classList.remove("active");
            const bars = toggle.querySelectorAll(".bar");
            bars[0].style.transform = "none";
            bars[1].style.opacity = "1";
            bars[2].style.transform = "none";
        });
    });
}

/* ==========================================================================
   4. GSAP ScrollTrigger Configurations
   ========================================================================== */
function initGSAPAnimations() {
    // Header Blur change on scroll
    ScrollTrigger.create({
        start: "top -50",
        onEnter: () => document.querySelector(".header").classList.add("scrolled"),
        onLeaveBack: () => document.querySelector(".header").classList.remove("scrolled"),
    });

    // Fade-in/Up animation triggers for section titles
    gsap.utils.toArray(".section-header").forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: "top 80%",
                toggleActions: "play none none none"
            },
            opacity: 0,
            y: 40,
            duration: 1,
            ease: "power3.out"
        });
    });

    // Hero Section Parallax scaling of the Celestial Wheel
    gsap.to(".wheel-outer", {
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        },
        scale: 1.45,
        rotation: 120,
        opacity: 0.15,
        ease: "none"
    });

    gsap.to(".hero-content", {
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        },
        y: -100,
        opacity: 0,
        ease: "none"
    });

    // Horizontal Scrolling Yugas Timeline (Desktop Only)
    const yugasSection = document.querySelector(".yugas-scroll-container");
    const yugasWrapper = document.querySelector(".yugas-wrapper");
    const panels = gsap.utils.toArray(".yuga-panel");

    if (window.innerWidth > 768) {
        gsap.to(yugasWrapper, {
            x: () => -(yugasWrapper.scrollWidth - window.innerWidth),
            ease: "none",
            scrollTrigger: {
                trigger: yugasSection,
                pin: true,
                scrub: 1,
                start: "top top",
                end: () => `+=${yugasWrapper.scrollWidth - window.innerWidth}`,
                invalidateOnRefresh: true,
            }
        });

        // Add active scaling effects to content within the timeline
        panels.forEach(panel => {
            const content = panel.querySelector(".panel-content");
            if (content) {
                gsap.from(content, {
                    x: 100,
                    opacity: 0.2,
                    duration: 0.8,
                    scrollTrigger: {
                        trigger: panel,
                        containerAnimation: gsap.actions ? gsap.actions[0] : null, // Coordinate with parent timeline
                        start: "left 80%",
                        toggleActions: "play reverse play reverse"
                    }
                });
            }
        });
    }

    // Active Navbar highlighting based on scrolling sections
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 120) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });
    });
}

/* ==========================================================================
   5. Temple of Vedic Wisdom Oracle Card Logic
   ========================================================================== */
const SHLOKA_DATABASE = [
    {
        source: "BHAGAVAD GITA 2.47",
        sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।<br>मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥",
        translation: '"You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions."',
        wisdom: "Focus 100% of your energy on the process and the execution. Letting go of anxiety over results leads directly to peace and high performance."
    },
    {
        source: "BHAGAVAD GITA 6.5",
        sanskrit: "उद्धरेदात्मनात्मानं नात्मानमवसादयेत् ।<br>आत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः ॥",
        translation: '"Elevate yourself through the power of your own mind, and do not degrade yourself. For the mind can be your greatest friend, or your worst enemy."',
        wisdom: "Mental self-discipline dictates success. Master your thoughts, negative narratives, and internal alignment to conquer obstacles."
    },
    {
        source: "BHAGAVAD GITA 2.56",
        sanskrit: "दुःखेष्वनुद्विग्नमनाः सुखेषु विगतस्पृहः ।<br>वीतरागभयक्रोधः स्थितधीर्मुनिरुच्यते ॥",
        translation: '"One whose mind remains undisturbed amidst misery, who does not crave pleasure, and who is free from attachment, fear, and anger, is a sage of steady wisdom."',
        wisdom: "Seek emotional balance. Do not over-celebrate temporary highs, nor let failures break your focus. Equilibrium breeds resilience."
    },
    {
        source: "BHAGAVAD GITA 18.61",
        sanskrit: "ईश्वरः सर्वभूतानां हृद्देशेऽर्जुन तिष्ठति ।<br>भ्रामयन्सर्वभूतानि यन्त्रारूढानि मायया ॥",
        translation: '"The Supreme Divine dwells in the hearts of all living beings, directing their wanderings by cosmic energy (Maya), like passengers on a machine."',
        wisdom: "Recognize that there is a cosmic order to things. Focus on what you can control, accept what you cannot, and trust the journey of life."
    },
    {
        source: "ISHA UPANISHAD 1.1",
        sanskrit: "ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत् ।<br>तेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम् ॥",
        translation: '"Everything in this universe is pervaded by the Divine. Therefore, accept what is allotted to you with gratitude, and do not covet others\' wealth."',
        wisdom: "Acknowledge abundance instead of scarcity. Real fulfillment lies in appreciation and sharing, rather than comparative greed."
    }
];

function initVedicOracle() {
    const card = document.getElementById("wisdom-card");
    const drawBtn = document.getElementById("draw-card-action-btn");
    const redrawBtn = document.getElementById("redraw-btn");
    
    const sourceEl = document.getElementById("shloka-source");
    const sanskritEl = document.getElementById("shloka-sanskrit");
    const translationEl = document.getElementById("shloka-translation");
    const wisdomEl = document.getElementById("shloka-wisdom");

    if (!card || !drawBtn || !redrawBtn) return;

    let isFlipped = false;

    function drawCard() {
        if (isFlipped) return;

        // Choose a random Shloka excluding current if possible
        const randomIndex = Math.floor(Math.random() * SHLOKA_DATABASE.length);
        const data = SHLOKA_DATABASE[randomIndex];

        // Populate front details
        sourceEl.textContent = data.source;
        sanskritEl.innerHTML = data.sanskrit;
        translationEl.textContent = data.translation;
        wisdomEl.innerHTML = `<strong class="wisdom-label">Modern Takeaway:</strong> ${data.wisdom}`;

        // 3D Flip Anim
        card.classList.add("flipped");
        isFlipped = true;
        
        // Toggle Buttons display
        drawBtn.style.opacity = "0.5";
        drawBtn.disabled = true;
    }

    function resetCard() {
        if (!isFlipped) return;

        card.classList.remove("flipped");
        isFlipped = false;

        // Enable draw action again
        setTimeout(() => {
            drawBtn.style.opacity = "1";
            drawBtn.disabled = false;
        }, 600);
    }

    // Event Binders
    card.addEventListener("click", () => {
        if (!isFlipped) drawCard();
    });

    drawBtn.addEventListener("click", drawCard);
    redrawBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // Avoid triggering card click handler
        resetCard();
        setTimeout(drawCard, 850); // Flip back, load new, flip front again
    });
}

/* ==========================================================================
   6. Interactive Mythology Trivia Quiz Logic
   ========================================================================== */
const QUIZ_QUESTIONS = [
    {
        question: "Which sacred bow did Lord Rama string to win Mother Sita's hand in marriage during the Svayamvara?",
        options: ["Pinaka", "Gandiva", "Sharanga", "Vijaya"],
        answer: 0,
        explanation: "Pinaka is the legendary bow of Lord Shiva, given to King Janaka. None of the other princes could even lift it, but Lord Rama easily strung and snapped it, demonstrating his divine stature."
    },
    {
        question: "Who is credited with writing down the epic Mahabharata as sage Vyasa dictated it?",
        options: ["Sage Valmiki", "Lord Ganesha", "Devarshi Narada", "Sage Vishwamitra"],
        answer: 1,
        explanation: "Lord Ganesha agreed to write the Mahabharata on the condition that Sage Vyasa dictate the verses continuously without pausing. Vyasa agreed, counter-proposing that Ganesha must fully comprehend every verse before writing it down."
    },
    {
        question: "Which celestial bird sacrificed its wings and life in an attempt to protect Sita from being abducted by Ravana?",
        options: ["Garuda", "Sampati", "Jatayu", "Kagbhusundi"],
        answer: 2,
        explanation: "Jatayu, the noble vulture king, witnessed Ravana forcibly carrying Sita to Lanka. Knowing he was outmatched, he fought Ravana bravely to hold him back, sacrificing his life in absolute righteous duty (Dharma)."
    },
    {
        question: "Who was the architect who designed and constructed the beautiful magical assembly hall (Maya Sabha) for the Pandavas at Indraprastha?",
        options: ["Vishwakarma", "Mayasura", "Sage Bharadwaja", "Bhrigu"],
        answer: 1,
        explanation: "Mayasura, the king of the Danavas, constructed the Maya Sabha in gratitude to Arjuna and Krishna for saving him during the burning of the Khandava forest. The hall was famous for its optical illusions, confusing water with land."
    },
    {
        question: "In the battle of Mahabharata, what is the name of Lord Krishna's divine conch shell (Shankha)?",
        options: ["Devadatta", "Panchajanya", "Paundra", "Anantavijaya"],
        answer: 1,
        explanation: "Lord Krishna's conch shell is Panchajanya. Arjuna's is Devadatta, and Yudhisthira's is Anantavijaya. The sounding of Panchajanya struck terror into the hearts of the Kaurava army, signaling the rise of righteousness."
    }
];

function initMythologyQuiz() {
    let currentQuestionIndex = 0;
    let score = 0;
    let optionSelected = false;

    // Dom Selectors
    const startScreen = document.getElementById("quiz-start-screen");
    const questionScreen = document.getElementById("quiz-question-screen");
    const resultScreen = document.getElementById("quiz-result-screen");
    
    const startBtn = document.getElementById("start-quiz-btn");
    const nextBtn = document.getElementById("next-question-btn");
    const restartBtn = document.getElementById("restart-quiz-btn");
    
    const questionText = document.getElementById("question-text");
    const optionsGroup = document.getElementById("quiz-options");
    const progressFill = document.getElementById("quiz-progress");
    const currentQNum = document.getElementById("current-q-num");
    
    const feedbackBox = document.getElementById("quiz-feedback");
    const feedbackIcon = document.getElementById("feedback-icon");
    const feedbackStatusText = document.getElementById("feedback-status-text");
    const feedbackExpText = document.getElementById("feedback-explanation-text");
    
    const resultScore = document.getElementById("result-score-num");
    const resultRank = document.getElementById("result-rank-text");
    const resultRankDesc = document.getElementById("result-rank-desc-text");

    if (!startScreen || !questionScreen || !resultScreen || !startBtn) return;

    // Start Quiz action
    startBtn.addEventListener("click", () => {
        startScreen.classList.remove("active");
        questionScreen.classList.add("active");
        loadQuestion(0);
    });

    function loadQuestion(index) {
        currentQuestionIndex = index;
        optionSelected = false;
        
        // Reset layouts
        nextBtn.disabled = true;
        feedbackBox.classList.remove("visible", "correct-feedback", "incorrect-feedback");
        optionsGroup.innerHTML = "";

        const qData = QUIZ_QUESTIONS[index];
        questionText.textContent = qData.question;
        currentQNum.textContent = index + 1;
        progressFill.style.width = `${((index + 1) / QUIZ_QUESTIONS.length) * 100}%`;

        // Render Options
        qData.options.forEach((optText, optIdx) => {
            const btn = document.createElement("button");
            btn.className = "quiz-option";
            btn.innerHTML = `${optText} <span class="opt-indicator"></span>`;
            btn.addEventListener("click", () => selectOption(optIdx));
            optionsGroup.appendChild(btn);
        });
    }

    function selectOption(selectedIdx) {
        if (optionSelected) return; // Prevent multiple clicks
        optionSelected = true;

        const qData = QUIZ_QUESTIONS[currentQuestionIndex];
        const options = optionsGroup.querySelectorAll(".quiz-option");
        
        const isCorrect = (selectedIdx === qData.answer);
        if (isCorrect) score++;

        // Highlight options
        options.forEach((btn, idx) => {
            btn.disabled = true; // Disable further actions
            if (idx === qData.answer) {
                btn.classList.add("correct");
                btn.querySelector(".opt-indicator").innerHTML = '<i data-lucide="check"></i>';
            } else if (idx === selectedIdx && !isCorrect) {
                btn.classList.add("incorrect");
                btn.querySelector(".opt-indicator").innerHTML = '<i data-lucide="x"></i>';
            }
        });

        // Re-init lucide icons on dynamically created components
        if (window.lucide) window.lucide.createIcons();

        // Render Feedback Box
        feedbackBox.classList.add("visible");
        if (isCorrect) {
            feedbackBox.classList.add("correct-feedback");
            feedbackStatusText.textContent = "Righteous! Correct Answer.";
            feedbackStatusText.style.color = "var(--accent-green)";
        } else {
            feedbackBox.classList.add("incorrect-feedback");
            feedbackStatusText.textContent = "Alas! Incorrect.";
            feedbackStatusText.style.color = "#ef4444";
        }
        feedbackExpText.textContent = qData.explanation;

        nextBtn.disabled = false;
    }

    nextBtn.addEventListener("click", () => {
        if (currentQuestionIndex + 1 < QUIZ_QUESTIONS.length) {
            loadQuestion(currentQuestionIndex + 1);
        } else {
            showResults();
        }
    });

    function showResults() {
        questionScreen.classList.remove("active");
        resultScreen.classList.add("active");
        
        resultScore.textContent = score;

        // Custom Ranks based on Score
        let rank = "";
        let desc = "";

        if (score === 5) {
            rank = "Vedic Rishi (Sage)";
            desc = "Supreme wisdom! Your deep insight into the ancient lore, characters, and metaphysics of Indian epics is absolute. You reside in the realm of truth.";
        } else if (score >= 3) {
            rank = "Legend Seeker";
            desc = "Admirable skill! You have studied the chronicles closely and possess deep awareness of core epics. The pathway to high sagehood is open to you.";
        } else {
            rank = "Epic Pilgrim";
            desc = "A good start! You have taken your first step into the infinite NandniVerse. Keep searching, reading, and listening to uncover ancient wisdom.";
        }

        resultRank.textContent = rank;
        resultRankDesc.textContent = desc;
    }

    // Restart Quiz
    restartBtn.addEventListener("click", () => {
        score = 0;
        resultScreen.classList.remove("active");
        questionScreen.classList.add("active");
        loadQuestion(0);
    });
}

/* ==========================================================================
   7. Newsletter Subscription Event Handling
   ========================================================================== */
function initNewsletter() {
    const form = document.getElementById("newsletter-form");
    const successMsg = document.getElementById("newsletter-success");

    if (!form || !successMsg) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const input = document.getElementById("newsletter-email");
        if (!input.value) return;

        // Simple smooth visual success fade
        form.style.opacity = "0";
        setTimeout(() => {
            form.style.display = "none";
            successMsg.classList.add("visible");
        }, 400);
    });
}
