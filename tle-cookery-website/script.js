// Dynamic Grade Switching Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get all grade buttons
    const gradeButtons = document.querySelectorAll('.grade-btn');
    const gradeContents = document.querySelectorAll('.grade-content');

    // Function to switch grade content
    function switchGrade(gradeLevel) {
        // Update button states
        gradeButtons.forEach(btn => {
            if (btn.dataset.grade === gradeLevel) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Update content visibility
        gradeContents.forEach(content => {
            if (content.id === `grade-${gradeLevel}-content`) {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        });

        // Save preference to localStorage
        localStorage.setItem('selectedGrade', gradeLevel);

        // Scroll to top of content smoothly
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // Show notification
        showNotification(`Switched to Grade ${gradeLevel} content`);
    }

    // Add click event listeners to grade buttons
    gradeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const grade = this.dataset.grade;
            switchGrade(grade);
        });
    });

    // Check for saved grade preference on page load
    const savedGrade = localStorage.getItem('selectedGrade');
    if (savedGrade) {
        switchGrade(savedGrade);
    }

    // Notification function
    function showNotification(message) {
        // Remove existing notification if any
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
            font-weight: bold;
        `;

        // Add to page
        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Add keyboard navigation (1 for Grade 9, 2 for Grade 10)
    document.addEventListener('keypress', function(e) {
        if (e.key === '1') {
            switchGrade('9');
        } else if (e.key === '2') {
            switchGrade('10');
        }
    });

    // Recipe card interactions
    const recipeCards = document.querySelectorAll('.recipe-card');
    recipeCards.forEach(card => {
        card.addEventListener('click', function() {
            const recipeName = this.querySelector('h4').textContent;
            showNotification(`Recipe: ${recipeName} - Click to learn more!`);
        });
    });

    // Topic card interactions with expand/collapse (for mobile)
    const topicCards = document.querySelectorAll('.topic-card');
    if (window.innerWidth <= 768) {
        topicCards.forEach(card => {
            card.addEventListener('click', function() {
                this.classList.toggle('expanded');
                const ul = this.querySelector('ul');
                if (ul) {
                    ul.style.display = ul.style.display === 'none' ? 'block' : 'none';
                }
            });
        });
    }

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll to top button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        display: none;
        z-index: 999;
        transition: all 0.3s ease;
    `;

    document.body.appendChild(scrollTopBtn);

    // Show/hide scroll to top button
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.display = 'block';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });

    // Scroll to top when clicked
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Hover effect for scroll button
    scrollTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });

    scrollTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });

    // Progress indicator
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #ff6b35 0%, #f7931e 100%);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    // Update progress bar on scroll
    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });

    // Add fade-in animation for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease-in forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all content sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.style.opacity = '0';
        observer.observe(section);
    });

    // Print functionality
    function printContent() {
        window.print();
    }

    // Add print button to each grade content
    gradeContents.forEach(content => {
        const printBtn = document.createElement('button');
        printBtn.textContent = '🖨️ Print This Content';
        printBtn.className = 'print-btn';
        printBtn.style.cssText = `
            display: block;
            margin: 2rem auto;
            padding: 1rem 2rem;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: bold;
            cursor: pointer;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
            transition: all 0.3s ease;
        `;

        printBtn.addEventListener('click', printContent);
        printBtn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.3)';
        });
        printBtn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
        });

        content.appendChild(printBtn);
    });

    // Welcome message on first visit
    if (!localStorage.getItem('hasVisited')) {
        setTimeout(() => {
            showNotification('Welcome! Select your grade level to get started 🎓');
            localStorage.setItem('hasVisited', 'true');
        }, 1000);
    }

    // Add search functionality
    const searchContainer = document.createElement('div');
    searchContainer.className = 'search-container';
    searchContainer.style.cssText = `
        text-align: center;
        margin: 2rem 0;
        padding: 1rem;
    `;

    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search for topics, recipes, or techniques...';
    searchInput.className = 'search-input';
    searchInput.style.cssText = `
        width: 100%;
        max-width: 600px;
        padding: 1rem;
        font-size: 1rem;
        border: 2px solid #ddd;
        border-radius: 25px;
        outline: none;
        transition: all 0.3s ease;
    `;

    searchInput.addEventListener('focus', function() {
        this.style.borderColor = '#ff6b35';
        this.style.boxShadow = '0 0 10px rgba(255, 107, 53, 0.3)';
    });

    searchInput.addEventListener('blur', function() {
        this.style.borderColor = '#ddd';
        this.style.boxShadow = 'none';
    });

    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const activeContent = document.querySelector('.grade-content.active');
        const sections = activeContent.querySelectorAll('.content-section');

        sections.forEach(section => {
            const text = section.textContent.toLowerCase();
            if (text.includes(searchTerm) || searchTerm === '') {
                section.style.display = 'block';
            } else {
                section.style.display = 'none';
            }
        });

        if (searchTerm && document.querySelector('.content-section[style*="display: block"]') === null) {
            showNotification('No results found. Try different keywords!');
        }
    });

    searchContainer.appendChild(searchInput);
    
    // Insert search after grade selector
    const gradeSelector = document.querySelector('.grade-selector');
    gradeSelector.parentNode.insertBefore(searchContainer, gradeSelector.nextSibling);

    // Log usage analytics (localStorage)
    function logAnalytics(action) {
        const analytics = JSON.parse(localStorage.getItem('analytics') || '{}');
        analytics[action] = (analytics[action] || 0) + 1;
        localStorage.setItem('analytics', JSON.stringify(analytics));
    }

    // Track grade switches
    gradeButtons.forEach(btn => {
        btn.addEventListener('click', () => logAnalytics('grade_' + btn.dataset.grade));
    });

    console.log('TLE-Cookery Website Loaded Successfully! 🍳');
    console.log('Keyboard shortcuts: Press 1 for Grade 9, Press 2 for Grade 10');
});
