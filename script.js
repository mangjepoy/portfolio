    const phrases = [
        "I'm a Computer Engineering student specializing in embedded systems",
        "I design smart hardware and interactive systems",
        "I integrate microcontrollers, sensors, and low-level programming",
        "I create efficient, reliable, and innovative technology solutions"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.querySelector('.typing-text');

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            setTimeout(typeEffect, 2000);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(typeEffect, 500);
        } else {
            setTimeout(typeEffect, isDeleting ? 50 : 100);
        }
    }

    // Start typing effect
    typeEffect();

    // Custom cursor
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');

    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate(${e.clientX - 5}px, ${e.clientY - 5}px)`;
        follower.style.transform = `translate(${e.clientX - 15}px, ${e.clientY - 15}px)`;
    });

    // Hover effect on links
    document.querySelectorAll('a, button, .project').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            follower.style.transform = 'scale(1.5)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            follower.style.transform = 'scale(1)';
        });
    });

    // Mobile menu toggle
    document.querySelector('.menu-btn').addEventListener('click', () => {
        document.querySelector('nav ul').classList.toggle('show');
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Project modal
    function openProject(project) {
        const modal = document.getElementById("modal");
        const title = document.getElementById("projectTitle");
        const desc = document.getElementById("projectDescription");
        const tags = document.getElementById("modalTags");
    
        document.body.style.overflow = "hidden";
        modal.style.display = "flex";
    
        const projects = {
            pawpal: {
                title: "PAWPAL",
                tags: ["IoT", "Raspberry Pi", "YOLOv8", "2025"],
                description: "PawPal is an IoT-enabled smart dog house developed as a capstone project. It features automated food, milk, and water dispensers with customizable portion control, a built-in milk cleaning mechanism, and an adaptive ventilation system. Powered by Raspberry Pi and YOLOv8 computer vision, the system provides real-time activity detection and a live video feed accessible through a custom-built Android application."
            },
            naturalink: {
                title: "NATURALINK",
                tags: ["LoRaWAN", "Smart Agriculture", "IoT", "2024"],
                description: "Naturalink is a smart greenhouse system designed to improve traditional farming methods through IoT and LoRaWAN technology. The system integrates temperature, humidity, soil moisture, and light intensity sensors to maintain optimal growing conditions. It features automated irrigation control, threshold-based alerts, and historical data analysis with graphical insights to support better crop management decisions."
            }
        };
    
        if (projects[project]) {
            title.innerText = projects[project].title;
            desc.innerText = projects[project].description;
            tags.innerHTML = projects[project].tags.map(tag => `<span>${tag}</span>`).join("");
        }
    }
    
    function closeModal() {
        const modal = document.getElementById("modal");
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
    
    // Close modal when clicking outside modal content
    window.addEventListener('click', (e) => {
        const modal = document.getElementById("modal");
        if (e.target === modal) closeModal();
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape") closeModal();
    });

    // Animate skill bars on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.skill-progress').forEach(bar => {
                    bar.style.width = bar.style.width; // trigger animation
                });
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('#skills').forEach(section => observer.observe(section));

    // Remove loader after animation
    setTimeout(() => {
        document.querySelector('.loader').style.display = 'none';
    }, 3000);

    // --- Firebase & EmailJS setup ---

    // Firebase
    // Firebase imports 
    import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

    const firebaseConfig = {
    apiKey: "AIzaSyB3oozfn0avh-qcQMKbFq43udPBUMVS3AY",
    authDomain: "zaldi-portfolio.firebaseapp.com",
    projectId: "zaldi-portfolio",
    storageBucket: "zaldi-portfolio.firebasestorage.app",
    messagingSenderId: "803686770574",
    appId: "1:803686770574:web:245009eb35ef8ebc4366df",
    measurementId: "G-D4FT7J4HX4"
    };

    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);

    // Contact form submission
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector('textarea').value;

    try {
        // Save to Firebase
        await addDoc(collection(db, 'messages'), {
        name,
        email,
        message,
        timestamp: serverTimestamp()
        });
        console.log("Saved to Firebase");

        // Send with EmailJS
        emailjs.init("2_4L8XskBRwnge8xf");
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        emailjs.sendForm('service_kjkv8bm', 'template_aw7lusi', this)
        .then(() => { alert('✅ Message sent to your email!'); this.reset(); });
    });

    const firebaseConfig = {
        apiKey: "AIzaSyB3oozfn0avh-qcQMKbFq43udPBUMVS3AY",
        authDomain: "zaldi-portfolio.firebaseapp.com",
        projectId: "zaldi-portfolio",
        // ... your full config
    };

    firebase.initializeApp(firebaseConfig);
    const db = firebase.firestore();


        contactForm.reset();
    } catch (error) {
        console.error("Firebase error:", error);
    }
    }); 