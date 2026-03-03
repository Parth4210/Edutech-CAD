// Ensure DOM is fully loaded before executing scripts
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. UI Interactions ---

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Scroll Animation (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in-up');
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                e.preventDefault();
                // Close mobile menu if open
                if(navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    mobileBtn.querySelector('i').classList.replace('fa-times', 'fa-bars');
                }
                
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

});

// --- 2. IBM Watson Assistant Integration Placeholder ---
// DO NOT MODIFY THIS BLOCK STRUCTURE unless you are setting up standard Watson Assistant
// REPLACING PLACEHOLDERS: Simply replace YOUR_INTEGRATION_ID, YOUR_REGION, and YOUR_SERVICE_INSTANCE_ID with actual values from IBM Cloud.
window.watsonAssistantChatOptions = {
    // REQUIRED: Insert your Integration ID here (found in Watson Assistant app settings)
    integrationID: "YOUR_INTEGRATION_ID_HERE", // e.g., "d3f4452a-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
    
    // REQUIRED: Insert your Region here
    region: "YOUR_REGION_HERE", // e.g., "us-south", "eu-gb", "au-syd"
    
    // REQUIRED: Insert your Service Instance ID here
    serviceInstanceID: "YOUR_SERVICE_INSTANCE_ID_HERE", // e.g., "b5b5b5b5-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
    
    onLoad: async (instance) => {
        // You can add custom code here that runs when Watson Assistant is loaded
        await instance.render();
    }
};

// Injection Script for Watson Assistant
// This standard boilerplate code fetches the Watson Assistant web chat UI
setTimeout(function(){
    const t=document.createElement('script');
    t.src="https://web-chat.global.assistant.watson.appdomain.cloud/versions/" + (window.watsonAssistantChatOptions.clientVersion || 'latest') + "/WatsonAssistantChatEntry.js";
    document.head.appendChild(t);
});
