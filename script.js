/* -------------------------------------------------------------
 * Custom JavaScript for Lawctopus Contract Drafting Landing Page
 * ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Header Scroll Effect
    const mainHeader = document.getElementById('mainHeader');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    // Trigger once on page load to handle refreshing mid-page
    handleScroll();


    // 2. Mobile Navigation Toggle
    const mobileNavToggle = document.getElementById('mobileNavToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileNavToggle && navMenu) {
        mobileNavToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileNavToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });
        
        // Close menu when clicking links
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNavToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
        
        // Close menu when clicking outside the menu
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileNavToggle.contains(e.target)) {
                mobileNavToggle.classList.remove('open');
                navMenu.classList.remove('open');
            }
        });
    }


    // 3. Accordion Interaction (details elements)
    // Make it behave like a classic accordion (only one open at a time in the same column/faq section)
    const faqDetails = document.querySelectorAll('.faq-item');
    
    faqDetails.forEach(targetDetail => {
        targetDetail.addEventListener('toggle', () => {
            // Only act if the detail has just been opened
            if (targetDetail.open) {
                faqDetails.forEach(detail => {
                    if (detail !== targetDetail && detail.open) {
                        detail.removeAttribute('open');
                    }
                });
            }
        });
    });


    // 4. Smooth Scroll for Anchor Links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Allow default behavior for empty href or just '#'
            if (href === '#' || href === '') return;
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                
                // Adjust scroll position to account for sticky header height
                const headerOffset = mainHeader.offsetHeight || 70;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    // 5. Interactive Demo Click Actions
    const watchOverviewBtn = document.getElementById('watchOverviewBtn');
    if (watchOverviewBtn) {
        watchOverviewBtn.addEventListener('click', () => {
            alert('Watch Course Overview video coming soon!');
        });
    }

    const detailedCurriculumBtn = document.getElementById('detailedCurriculumBtn');
    if (detailedCurriculumBtn) {
        detailedCurriculumBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Downloading full detailed curriculum syllabus PDF...');
        });
    }

    const enrollNowBtn = document.getElementById('enrollNowBtn');
    if (enrollNowBtn) {
        enrollNowBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Redirecting to the secure checkout page...');
        });
    }

});
