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
    initVedicLeadershipGrader();
    initCallBookingWidget();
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

    function updateFollower() {
        followX += (mouseX - followX) * 0.15;
        followY += (mouseY - followY) * 0.15;
        
        follower.style.left = `${followX}px`;
        follower.style.top = `${followY}px`;
        
        requestAnimationFrame(updateFollower);
    }
    updateFollower();

    // Event Binders
    function bindHoverEffects() {
        const hoverElements = document.querySelectorAll("a, button, select, textarea, .oracle-card, .quiz-option, .social-icon, .btn, .booking-service-item, .calendar-day, .time-slot");
        hoverElements.forEach(el => {
            // Remove existing to avoid double-binding if called multiple times
            el.removeEventListener("mouseenter", addHoverClass);
            el.removeEventListener("mouseleave", removeHoverClass);
            
            el.addEventListener("mouseenter", addHoverClass);
            el.addEventListener("mouseleave", removeHoverClass);
        });
    }

    function addHoverClass() {
        cursor.classList.add("hovered");
        follower.classList.add("hovered");
    }

    function removeHoverClass() {
        cursor.classList.remove("hovered");
        follower.classList.remove("hovered");
    }

    bindHoverEffects();

    // Expose binding globally for dynamically loaded elements
    window.bindCursorHover = bindHoverEffects;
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
            
            const hues = [28, 36, 42]; // Saffron, amber, gold
            this.hue = hues[Math.floor(Math.random() * hues.length)];
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.alpha -= this.fadeSpeed;

            if (this.y < -10 || this.x < -10 || this.x > width + 10 || this.alpha <= 0) {
                this.reset();
                this.y = height + 10;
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

    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = "rgba(7, 7, 10, 0.05)";
        ctx.fillRect(0, 0, width, height);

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
    ScrollTrigger.create({
        start: "top -50",
        onEnter: () => document.querySelector(".header").classList.add("scrolled"),
        onLeaveBack: () => document.querySelector(".header").classList.remove("scrolled"),
    });

    gsap.utils.toArray(".section-header").forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: "top 85%",
                toggleActions: "play none none none"
            },
            opacity: 0,
            y: 35,
            duration: 0.9,
            ease: "power3.out"
        });
    });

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

    // Horizontal Scrolling Timeline (Desktop Only)
    const yugasSection = document.querySelector(".yugas-scroll-container");
    const yugasWrapper = document.querySelector(".yugas-wrapper");
    const panels = gsap.utils.toArray(".yuga-panel");

    if (window.innerWidth > 768 && yugasWrapper && yugasSection) {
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

        panels.forEach(panel => {
            const content = panel.querySelector(".panel-content");
            if (content) {
                gsap.from(content, {
                    x: 100,
                    opacity: 0.2,
                    duration: 0.8,
                    scrollTrigger: {
                        trigger: panel,
                        containerAnimation: gsap.actions ? gsap.actions[0] : null,
                        start: "left 80%",
                        toggleActions: "play reverse play reverse"
                    }
                });
            }
        });
    }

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

        const randomIndex = Math.floor(Math.random() * SHLOKA_DATABASE.length);
        const data = SHLOKA_DATABASE[randomIndex];

        sourceEl.textContent = data.source;
        sanskritEl.innerHTML = data.sanskrit;
        translationEl.textContent = data.translation;
        wisdomEl.innerHTML = `<strong class="wisdom-label">Modern Takeaway:</strong> ${data.wisdom}`;

        card.classList.add("flipped");
        isFlipped = true;
        
        drawBtn.style.opacity = "0.5";
        drawBtn.disabled = true;
    }

    function resetCard() {
        if (!isFlipped) return;

        card.classList.remove("flipped");
        isFlipped = false;

        setTimeout(() => {
            drawBtn.style.opacity = "1";
            drawBtn.disabled = false;
        }, 600);
    }

    card.addEventListener("click", () => {
        if (!isFlipped) drawCard();
    });

    drawBtn.addEventListener("click", drawCard);
    redrawBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        resetCard();
        setTimeout(drawCard, 850);
    });
}

/* ==========================================================================
   6. Scenario-Based Vedic Leadership Grader Logic
   ========================================================================== */
const GRADER_QUESTIONS = [
    {
        question: "A competitor is launching heavily funded, highly deceptive campaign ads that target your core client base directly. Relying on Lord Krishna's instructions to Arjuna, what is your strategic stance?",
        options: [
            "Retreat, consolidate current loyal clients, and wait for the storm to blow over.",
            "Formulate an intensive, fact-based response campaign. Face the conflict head-on.",
            "Incorporate similar unethical marketing tactics to sabotage their operations in return."
        ],
        answer: 1,
        explanation: "Krishna's core teaching in the Bhagavad Gita emphasizes facing righteous battles (Dharma-Yuddha) directly, rather than fleeing. However, the fight must stay anchored in absolute ethical principles and truth, avoiding degrading self-conduct."
    },
    {
        question: "Your corporate cash reserves are dangerously depleted. A wealthy conglomerate offers a massive capital investment, but they demand that you integrate their questionable, non-transparent labor metrics. Based on Chanakya's Arthashastra, what do you do?",
        options: [
            "Accept the deal immediately to survive. Ethical metrics can be fixed once cash flow stabilizes.",
            "Refuse the capital completely. Re-structure operations organically to ensure value integrity.",
            "Accept the capital but run parallel secret books to bypass their non-transparent requirements."
        ],
        answer: 1,
        explanation: "Chanakya teaches that the core strength of an organization (Kosa and Danda) is entirely anchored in its ethical foundation (Dharma). Bad alliances with corrupt actors ultimately dilute internal systems, causing systemic long-term collapse."
    },
    {
        question: "A long-time loyal executive makes an enormous oversight that leaks highly secure client data. While it was not malicious, it was a severe operational failure. What is the correct Dharmic path of correction?",
        options: [
            "Cover up the error internally due to their long years of service and loyalty.",
            "Institute strict accountability: disclose the leak publicly, audit systems, and reassign the executive.",
            "Terminate the executive immediately to make an example, ignoring past loyalty."
        ],
        answer: 1,
        explanation: "Righteous leadership demands that you balance mercy (Daya) with absolute structural accountability. Dharma requires transparency to those harmed (the clients), corrective systemic audit, and reassignment, avoiding both nepotism and cruel punishment."
    },
    {
        question: "Your team has invested weeks of exhaustive labor into launching a revolutionary product, but it suffers an immediate failure due to bad market timing. The team is demotivated. How do you re-align focus based on Nishkama Karma?",
        options: [
            "Blame the market variables, scrap the product immediately, and shift to a safe, low-risk project.",
            "Remind the team that their value is anchored in the quality of their execution, not market results. Launch a retrospection loop.",
            "Launch high-pressure daily sprints, warning that bonuses depend completely on saving the product."
        ],
        answer: 1,
        explanation: "Nishkama Karma teaches that you are entitled to the work, not the fruits. By decoupling self-worth and operational focus from external outcomes, you eliminate anxiety and empower the team to execute review audits clearly."
    },
    {
        question: "An urgent operating crisis strikes on multiple fronts simultaneously (PR leak, server crash, client dispute). How do you delegate tasks among your core team drawing from the strengths of the Pandavas?",
        options: [
            "Handle everything yourself to ensure perfect execution, while your team waits for orders.",
            "Delegate based on the natural strengths and attributes of each individual executive.",
            "Assign tasks randomly to ensure equal workload distribution across everyone."
        ],
        answer: 1,
        explanation: "The Pandavas triumphed because Yudhishthira delegated roles by core natural attributes: Arjuna for high-skill tactical precision, Bhima for brute-force obstacle removal, Sahadeva for structural planning, and Nakula for diplomacy."
    }
];

function initVedicLeadershipGrader() {
    let currentQuestionIndex = 0;
    let score = 0;
    let optionSelected = false;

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
    const feedbackStatusText = document.getElementById("feedback-status-text");
    const feedbackExpText = document.getElementById("feedback-explanation-text");
    
    const resultScore = document.getElementById("result-score-num");
    const resultRank = document.getElementById("result-rank-text");
    const resultRankDesc = document.getElementById("result-rank-desc-text");

    if (!startScreen || !questionScreen || !resultScreen || !startBtn) return;

    startBtn.addEventListener("click", () => {
        startScreen.classList.remove("active");
        questionScreen.classList.add("active");
        loadQuestion(0);
    });

    function loadQuestion(index) {
        currentQuestionIndex = index;
        optionSelected = false;
        
        nextBtn.disabled = true;
        feedbackBox.classList.remove("visible", "correct-feedback", "incorrect-feedback");
        optionsGroup.innerHTML = "";

        const qData = GRADER_QUESTIONS[index];
        questionText.textContent = qData.question;
        currentQNum.textContent = index + 1;
        progressFill.style.width = `${((index + 1) / GRADER_QUESTIONS.length) * 100}%`;

        qData.options.forEach((optText, optIdx) => {
            const btn = document.createElement("button");
            btn.className = "quiz-option";
            btn.innerHTML = `${optText} <span class="opt-indicator"></span>`;
            btn.addEventListener("click", () => selectOption(optIdx));
            optionsGroup.appendChild(btn);
        });

        if (window.bindCursorHover) window.bindCursorHover();
    }

    function selectOption(selectedIdx) {
        if (optionSelected) return;
        optionSelected = true;

        const qData = GRADER_QUESTIONS[currentQuestionIndex];
        const options = optionsGroup.querySelectorAll(".quiz-option");
        
        const isCorrect = (selectedIdx === qData.answer);
        if (isCorrect) score++;

        options.forEach((btn, idx) => {
            btn.disabled = true;
            if (idx === qData.answer) {
                btn.classList.add("correct");
                btn.querySelector(".opt-indicator").innerHTML = '<i data-lucide="check"></i>';
            } else if (idx === selectedIdx && !isCorrect) {
                btn.classList.add("incorrect");
                btn.querySelector(".opt-indicator").innerHTML = '<i data-lucide="x"></i>';
            }
        });

        if (window.lucide) window.lucide.createIcons();

        feedbackBox.classList.add("visible");
        if (isCorrect) {
            feedbackBox.classList.add("correct-feedback");
            feedbackStatusText.textContent = "Strategic Alignment Confirmed!";
            feedbackStatusText.style.color = "var(--accent-green)";
        } else {
            feedbackBox.classList.add("incorrect-feedback");
            feedbackStatusText.textContent = "Strategic Disalignment.";
            feedbackStatusText.style.color = "#ef4444";
        }
        feedbackExpText.textContent = qData.explanation;

        nextBtn.disabled = false;
    }

    nextBtn.addEventListener("click", () => {
        if (currentQuestionIndex + 1 < GRADER_QUESTIONS.length) {
            loadQuestion(currentQuestionIndex + 1);
        } else {
            showResults();
        }
    });

    function showResults() {
        questionScreen.classList.remove("active");
        resultScreen.classList.add("active");
        
        resultScore.textContent = score;

        let rank = "";
        let desc = "";

        if (score === 5) {
            rank = "Vedic Prime Minister (Chanakya Rank)";
            desc = "Flawless strategic alignment! You manage organizations with absolute ethical integrity and extreme strategic foresight, mirroring Chanakya's legendary principles.";
        } else if (score >= 3) {
            rank = "Righteous Strategist (Arjuna Rank)";
            desc = "Strong tactical clarity! You understand your duty and face organizational hurdles directly, though minor refinements in balance will strengthen your execution.";
        } else {
            rank = "Vedic Apprentice";
            desc = "You have taken your first step. Your corporate decision-making tends to over-focus on short-term results. We strongly recommend booking a Vedic Strategy Consult to realign.";
        }

        resultRank.textContent = rank;
        resultRankDesc.textContent = desc;
    }

    restartBtn.addEventListener("click", () => {
        score = 0;
        resultScreen.classList.remove("active");
        questionScreen.classList.add("active");
        loadQuestion(0);
    });
}

/* ==========================================================================
   7. Multi-Step Call Booking Widget Engine
   ========================================================================== */
function initCallBookingWidget() {
    let currentStep = 1;
    
    // Booking choices state
    let selectedServiceKey = "media";
    let selectedServiceName = "Studios Growth Consultation";
    let selectedServiceDuration = "30 Mins";
    let selectedServicePrice = "Free Scrutiny";
    
    let selectedDateString = "";
    let selectedTimeSlot = "";

    // DOM Selectors
    const stepIndicators = document.querySelectorAll(".booking-step");
    const panelSlides = document.querySelectorAll(".booking-panel-slide");
    
    const serviceItems = document.querySelectorAll(".booking-service-item");
    const serviceTriggers = document.querySelectorAll(".select-service-trigger");

    const gotoStep2Btn = document.getElementById("booking-goto-step-2");
    const gotoStep3Btn = document.getElementById("booking-goto-step-3");
    
    const backtoStep1Btn = document.getElementById("booking-backto-step-1");
    const backtoStep2Btn = document.getElementById("booking-backto-step-2");
    const backtoStep2ConfirmBtn = document.getElementById("booking-backto-step-2");

    const confirmForm = document.getElementById("booking-confirm-form");
    const successPanel = document.getElementById("booking-success-panel");
    const restartBtn = document.getElementById("restart-booking-workflow-btn");
    
    // Calendar Element Selectors
    const calendarDays = document.getElementById("calendar-days");
    const calendarTitle = document.getElementById("calendar-title");
    const prevMonthBtn = document.getElementById("prev-month-btn");
    const nextMonthBtn = document.getElementById("next-month-btn");
    const selectedDateLabel = document.getElementById("selected-date-label");
    const slotsContainer = document.getElementById("slots-container");
    const timeSlotsGrid = document.getElementById("time-slots");

    // Summary Receipt Selectors
    const summaryName = document.getElementById("summary-service-name");
    const summaryDateTime = document.getElementById("summary-date-time");
    const summaryPrice = document.getElementById("summary-price");
    const receiptService = document.getElementById("receipt-service");
    const receiptTime = document.getElementById("receipt-time");

    if (!gotoStep2Btn || !gotoStep3Btn || !confirmForm) return;

    // Service Select Event Binders
    serviceItems.forEach(item => {
        item.addEventListener("click", () => {
            serviceItems.forEach(el => el.classList.remove("selected"));
            item.classList.add("selected");
            
            selectedServiceKey = item.dataset.service;
            selectedServiceName = item.dataset.name;
            selectedServiceDuration = item.dataset.duration;
            selectedServicePrice = item.dataset.price;
        });
    });

    // Handle Service select triggers on main page cards
    serviceTriggers.forEach(trigger => {
        trigger.addEventListener("click", () => {
            const targetService = trigger.dataset.service;
            const correspondingItem = document.querySelector(`.booking-service-item[data-service="${targetService}"]`);
            if (correspondingItem) {
                correspondingItem.click();
            }
        });
    });

    // Nav Steps transitions
    function transitionToStep(targetStep) {
        currentStep = targetStep;
        
        // Update Indicator Steps
        stepIndicators.forEach((indicator, idx) => {
            const stepIdx = idx + 1;
            indicator.classList.remove("active", "completed");
            
            if (stepIdx === currentStep) {
                indicator.classList.add("active");
            } else if (stepIdx < currentStep) {
                indicator.classList.add("completed");
            }
        });

        // Toggle slides display
        panelSlides.forEach(slide => slide.classList.remove("active"));
        const targetPanel = document.getElementById(`booking-step-${currentStep}`);
        if (targetPanel) {
            targetPanel.classList.add("active");
        }
        
        // Auto scroll viewport slightly to center booking widget
        const bookingSection = document.getElementById("booking");
        if (bookingSection && currentStep > 1) {
            bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }

    gotoStep2Btn.addEventListener("click", () => {
        transitionToStep(2);
        renderCalendar();
    });

    backtoStep1Btn.addEventListener("click", () => transitionToStep(1));
    
    gotoStep3Btn.addEventListener("click", () => {
        // Populate Summary receipts fields
        summaryName.textContent = selectedServiceName;
        summaryPrice.textContent = selectedServicePrice;
        summaryDateTime.textContent = `${selectedDateString} at ${selectedTimeSlot}`;
        
        transitionToStep(3);
    });

    if (backtoStep2Btn) {
        backtoStep2Btn.addEventListener("click", () => transitionToStep(2));
    }
    if (backtoStep2ConfirmBtn) {
        backtoStep2ConfirmBtn.addEventListener("click", () => transitionToStep(2));
    }

    // Dynamic Calendar Engine Setup
    let currentMonth = new Date().getMonth();
    let currentYear = new Date().getFullYear();
    const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    prevMonthBtn.addEventListener("click", () => {
        const today = new Date();
        if (currentYear > today.getFullYear() || (currentYear === today.getFullYear() && currentMonth > today.getMonth())) {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            renderCalendar();
        }
    });

    nextMonthBtn.addEventListener("click", () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar();
    });

    function renderCalendar() {
        calendarTitle.textContent = `${MONTH_NAMES[currentMonth]} ${currentYear}`;
        calendarDays.innerHTML = "";

        const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
        const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();
        
        const today = new Date();

        // Render Empty Buffer slots
        for (let i = 0; i < firstDayIndex; i++) {
            const empty = document.createElement("span");
            empty.className = "calendar-day empty";
            calendarDays.appendChild(empty);
        }

        // Render Actual Days
        for (let day = 1; day <= totalDays; day++) {
            const btn = document.createElement("button");
            btn.className = "calendar-day";
            btn.textContent = day;

            const loopDate = new Date(currentYear, currentMonth, day);
            
            // Highlight today's date
            if (day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear()) {
                btn.classList.add("today");
            }

            // Disable past dates and weekends (Saturday/Sunday)
            const isWeekend = (loopDate.getDay() === 0 || loopDate.getDay() === 6);
            
            // Set simple start limits (midnight comparison)
            const todayReset = new Date(today.getFullYear(), today.getMonth(), today.getDate());
            if (loopDate < todayReset || isWeekend) {
                btn.classList.add("disabled");
                btn.disabled = true;
            } else {
                btn.addEventListener("click", () => selectDate(day, btn));
            }

            calendarDays.appendChild(btn);
        }

        // Lock step 3 navigation until a slot is chosen
        gotoStep3Btn.disabled = true;
        resetTimeSlots();

        if (window.bindCursorHover) window.bindCursorHover();
    }

    function selectDate(day, element) {
        // Highlight active calendar day
        const days = calendarDays.querySelectorAll(".calendar-day");
        days.forEach(el => el.classList.remove("active"));
        element.classList.add("active");

        const selectedDate = new Date(currentYear, currentMonth, day);
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        selectedDateString = selectedDate.toLocaleDateString('en-US', options);

        selectedDateLabel.textContent = selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        
        // Generate Slots
        generateTimeSlots();
    }

    function resetTimeSlots() {
        selectedDateLabel.textContent = "Select a Date";
        slotsContainer.innerHTML = '<p class="select-date-prompt">Please select an active date from the calendar to inspect available times.</p>';
    }

    function generateTimeSlots() {
        slotsContainer.innerHTML = "";
        
        const list = document.createElement("div");
        list.className = "slots-grid";
        
        // Mock list of 5 premium professional slots
        const MOCK_SLOTS = ["10:00 AM", "11:30 AM", "02:00 PM", "03:30 PM", "05:00 PM"];
        
        MOCK_SLOTS.forEach(time => {
            const btn = document.createElement("button");
            btn.className = "time-slot";
            btn.textContent = time;
            
            btn.addEventListener("click", () => {
                const slots = list.querySelectorAll(".time-slot");
                slots.forEach(el => el.classList.remove("selected"));
                btn.classList.add("selected");
                
                selectedTimeSlot = time;
                gotoStep3Btn.disabled = false; // Unlock next slide
            });

            list.appendChild(btn);
        });

        slotsContainer.appendChild(list);
        
        if (window.bindCursorHover) window.bindCursorHover();
    }

    // Submit Booking Action Form
    confirmForm.addEventListener("submit", (e) => {
        e.preventDefault();

        // Get Input elements
        const nameInput = document.getElementById("client-name");
        const emailInput = document.getElementById("client-email");
        
        if (!nameInput.value || !emailInput.value) return;

        // Render Receipts confirmation banner
        receiptService.textContent = selectedServiceName;
        receiptTime.textContent = `${selectedDateString} at ${selectedTimeSlot}`;

        // Toggle slides display
        panelSlides.forEach(slide => slide.classList.remove("active"));
        successPanel.classList.add("active");

        // Set Step 3 progress indicator as completed
        stepIndicators[2].classList.remove("active");
        stepIndicators[2].classList.add("completed");
    });

    // Reset whole workflow
    restartBtn.addEventListener("click", () => {
        transitionToStep(1);
        confirmForm.reset();
        selectedDateString = "";
        selectedTimeSlot = "";
        gotoStep3Btn.disabled = true;
    });
}

/* ==========================================================================
   8. Newsletter Subscription Event Handling
   ========================================================================== */
function initNewsletter() {
    const form = document.getElementById("newsletter-form");
    const successMsg = document.getElementById("newsletter-success");

    if (!form || !successMsg) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const input = document.getElementById("newsletter-email");
        if (!input.value) return;

        form.style.opacity = "0";
        setTimeout(() => {
            form.style.display = "none";
            successMsg.classList.add("visible");
        }, 400);
    });
}
