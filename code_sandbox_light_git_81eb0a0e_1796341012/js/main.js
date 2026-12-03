/* ========================================
   DataVerse Pro - Main JavaScript
   Professional Data Visualization Platform
   ======================================== */

// ========================================
// Global Variables
// ========================================
let demoChart = null;
let currentChartType = 'revenue';

// ========================================
// Utility Functions
// ========================================

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Generate random data for charts
function generateRandomData(count, min, max) {
    return Array.from({ length: count }, () => 
        Math.floor(Math.random() * (max - min + 1)) + min
    );
}

// ========================================
// Navigation Bar
// ========================================

function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    const handleScroll = debounce(() => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, 10);
    
    window.addEventListener('scroll', handleScroll);
    
    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = navToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }
    
    // Active nav link based on scroll position
    const sections = document.querySelectorAll('section[id]');
    
    const highlightNavLink = debounce(() => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, 10);
    
    window.addEventListener('scroll', highlightNavLink);
    
    // Smooth scroll for anchor links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    navToggle.querySelector('i').classList.replace('fa-times', 'fa-bars');
                }
            }
        });
    });
}

// ========================================
// Hero Section - Particle Animation
// ========================================

function initHeroParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random size
        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random animation duration
        const duration = Math.random() * 20 + 10;
        particle.style.animationDuration = duration + 's';
        
        // Random delay
        const delay = Math.random() * 5;
        particle.style.animationDelay = delay + 's';
        
        // Styling
        particle.style.position = 'absolute';
        particle.style.backgroundColor = 'rgba(212, 175, 122, 0.3)';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.animation = `floatParticle ${duration}s ease-in-out ${delay}s infinite`;
        
        particlesContainer.appendChild(particle);
    }
    
    // Add particle animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0;
            }
            10% {
                opacity: 0.5;
            }
            50% {
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.5);
                opacity: 0.8;
            }
            90% {
                opacity: 0.5;
            }
        }
    `;
    document.head.appendChild(style);
}

// ========================================
// Stats Counter Animation
// ========================================

function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const animateCounter = (element) => {
        const target = parseFloat(element.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                // Format number based on value
                if (target >= 1000) {
                    element.textContent = Math.floor(current).toLocaleString() + '+';
                } else if (target >= 10 && target < 100) {
                    element.textContent = Math.floor(current) + '+';
                } else {
                    element.textContent = current.toFixed(1);
                }
                requestAnimationFrame(updateCounter);
            } else {
                // Final value
                if (target >= 1000) {
                    element.textContent = target.toLocaleString() + '+';
                } else if (target >= 10 && target < 100) {
                    element.textContent = target + '+';
                } else {
                    element.textContent = target.toFixed(1) + '%';
                }
            }
        };
        
        updateCounter();
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// ========================================
// AOS (Animate On Scroll) Implementation
// ========================================

function initAOS() {
    const elements = document.querySelectorAll('[data-aos]');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-aos-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    elements.forEach(element => observer.observe(element));
}

// ========================================
// Hero Mini Charts
// ========================================

function initHeroCharts() {
    // Hero Chart 1 - Revenue Line Chart
    const heroChart1 = document.getElementById('heroChart1');
    if (heroChart1) {
        const ctx1 = heroChart1.getContext('2d');
        new Chart(ctx1, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
                datasets: [{
                    data: [1.5, 1.7, 1.9, 2.0, 2.1, 2.3, 2.35, 2.4],
                    borderColor: '#D4AF7A',
                    backgroundColor: 'rgba(212, 175, 122, 0.15)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: '#D4AF7A',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(30, 30, 30, 0.95)',
                        titleColor: '#fff',
                        bodyColor: '#E0E0E0',
                        borderColor: '#D4AF7A',
                        borderWidth: 1,
                        padding: 10,
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                return '$' + context.parsed.y + 'M';
                            }
                        }
                    }
                },
                scales: {
                    x: { 
                        display: true,
                        grid: { display: false, drawBorder: false },
                        ticks: { 
                            color: 'rgba(255, 255, 255, 0.5)',
                            font: { size: 10 }
                        }
                    },
                    y: { 
                        display: true,
                        grid: { 
                            color: 'rgba(255, 255, 255, 0.05)',
                            drawBorder: false
                        },
                        ticks: { 
                            color: 'rgba(255, 255, 255, 0.5)',
                            font: { size: 10 },
                            callback: function(value) {
                                return '$' + value + 'M';
                            }
                        }
                    }
                }
            }
        });
    }
    
    // Hero Chart 2 - Sparkline
    const heroChart2 = document.getElementById('heroChart2');
    if (heroChart2) {
        const ctx2 = heroChart2.getContext('2d');
        new Chart(ctx2, {
            type: 'line',
            data: {
                labels: Array(24).fill(''),
                datasets: [{
                    data: generateRandomData(24, 14000, 16500),
                    borderColor: '#00B8D4',
                    backgroundColor: 'rgba(0, 184, 212, 0.2)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: false }
                },
                scales: {
                    x: { display: false },
                    y: { display: false }
                },
                animation: {
                    duration: 2000
                }
            }
        });
        
        // Animate real-time user count
        animateRealtimeUsers();
    }
    
    // Hero Chart 3 - Gauge Chart
    const heroChart3 = document.getElementById('heroChart3');
    if (heroChart3) {
        const ctx3 = heroChart3.getContext('2d');
        new Chart(ctx3, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [98.7, 1.3],
                    backgroundColor: [
                        'rgba(124, 77, 255, 0.9)',
                        'rgba(255, 255, 255, 0.05)'
                    ],
                    borderWidth: 0,
                    circumference: 180,
                    rotation: 270
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: false }
                },
                cutout: '70%'
            }
        });
    }
}

function animateRealtimeUsers() {
    const userElement = document.getElementById('realtimeUsers');
    if (!userElement) return;
    
    setInterval(() => {
        const currentValue = parseInt(userElement.textContent.replace(',', ''));
        const change = Math.floor(Math.random() * 20) - 10;
        const newValue = Math.max(15000, currentValue + change);
        userElement.textContent = newValue.toLocaleString();
    }, 2000);
}

// ========================================
// Chart.js Configuration
// ========================================

function getChartConfig(type) {
    const configs = {
        revenue: {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Revenue (in thousands)',
                    data: generateRandomData(12, 50, 200),
                    borderColor: '#D4AF7A',
                    backgroundColor: 'rgba(212, 175, 122, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    pointBackgroundColor: '#D4AF7A',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            color: '#E0E0E0',
                            font: {
                                family: 'Inter',
                                size: 14
                            },
                            padding: 20
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(30, 30, 30, 0.9)',
                        titleColor: '#FFFFFF',
                        bodyColor: '#E0E0E0',
                        borderColor: '#D4AF7A',
                        borderWidth: 1,
                        padding: 12,
                        displayColors: true,
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': $' + context.parsed.y + 'K';
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#B8B8B8',
                            font: {
                                family: 'Inter',
                                size: 12
                            }
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#B8B8B8',
                            font: {
                                family: 'Inter',
                                size: 12
                            },
                            callback: function(value) {
                                return '$' + value + 'K';
                            }
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        },
        users: {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'New Users',
                    data: generateRandomData(12, 1000, 5000),
                    backgroundColor: 'rgba(0, 184, 212, 0.8)',
                    borderColor: '#00B8D4',
                    borderWidth: 2,
                    borderRadius: 6,
                    hoverBackgroundColor: 'rgba(0, 184, 212, 1)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            color: '#E0E0E0',
                            font: {
                                family: 'Inter',
                                size: 14
                            },
                            padding: 20
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(30, 30, 30, 0.9)',
                        titleColor: '#FFFFFF',
                        bodyColor: '#E0E0E0',
                        borderColor: '#00B8D4',
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + context.parsed.y.toLocaleString();
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false,
                            drawBorder: false
                        },
                        ticks: {
                            color: '#B8B8B8',
                            font: {
                                family: 'Inter',
                                size: 12
                            }
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#B8B8B8',
                            font: {
                                family: 'Inter',
                                size: 12
                            },
                            callback: function(value) {
                                return value.toLocaleString();
                            }
                        }
                    }
                }
            }
        },
        performance: {
            type: 'radar',
            data: {
                labels: ['Speed', 'Reliability', 'Scalability', 'Security', 'User Experience', 'Support'],
                datasets: [{
                    label: 'Current Performance',
                    data: [92, 88, 95, 90, 87, 93],
                    borderColor: '#D4AF7A',
                    backgroundColor: 'rgba(212, 175, 122, 0.2)',
                    borderWidth: 3,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    pointBackgroundColor: '#D4AF7A',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }, {
                    label: 'Industry Average',
                    data: [75, 72, 78, 80, 70, 75],
                    borderColor: '#00B8D4',
                    backgroundColor: 'rgba(0, 184, 212, 0.1)',
                    borderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    pointBackgroundColor: '#00B8D4',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            color: '#E0E0E0',
                            font: {
                                family: 'Inter',
                                size: 14
                            },
                            padding: 20
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(30, 30, 30, 0.9)',
                        titleColor: '#FFFFFF',
                        bodyColor: '#E0E0E0',
                        borderColor: '#D4AF7A',
                        borderWidth: 1,
                        padding: 12
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        angleLines: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        pointLabels: {
                            color: '#E0E0E0',
                            font: {
                                family: 'Inter',
                                size: 12
                            }
                        },
                        ticks: {
                            color: '#B8B8B8',
                            backdropColor: 'transparent',
                            font: {
                                family: 'Inter',
                                size: 10
                            }
                        }
                    }
                }
            }
        }
    };
    
    return configs[type];
}

// ========================================
// Demo Chart Initialization
// ========================================

function initDemoChart() {
    const canvas = document.getElementById('demoChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Create initial chart
    const config = getChartConfig(currentChartType);
    demoChart = new Chart(ctx, config);
    
    // Tab switching
    const demoTabs = document.querySelectorAll('.demo-tab');
    demoTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            demoTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Get chart type
            const chartType = tab.getAttribute('data-chart');
            currentChartType = chartType;
            
            // Update chart
            updateChart(chartType);
        });
    });
    
    // Update data button
    const updateDataBtn = document.getElementById('updateData');
    if (updateDataBtn) {
        updateDataBtn.addEventListener('click', () => {
            updateChartData();
            
            // Visual feedback
            updateDataBtn.innerHTML = '<i class="fas fa-check"></i> Updated!';
            setTimeout(() => {
                updateDataBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Update Data';
            }, 1500);
        });
    }
    
    // Export chart button
    const exportBtn = document.getElementById('exportChart');
    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            const url = demoChart.toBase64Image();
            const link = document.createElement('a');
            link.download = `dataverse-chart-${currentChartType}.png`;
            link.href = url;
            link.click();
            
            // Visual feedback
            exportBtn.innerHTML = '<i class="fas fa-check"></i> Exported!';
            setTimeout(() => {
                exportBtn.innerHTML = '<i class="fas fa-download"></i> Export';
            }, 1500);
        });
    }
}

function updateChart(type) {
    if (!demoChart) return;
    
    const config = getChartConfig(type);
    
    // Animate chart transition
    demoChart.destroy();
    const ctx = document.getElementById('demoChart').getContext('2d');
    demoChart = new Chart(ctx, config);
}

function updateChartData() {
    if (!demoChart) return;
    
    if (currentChartType === 'revenue') {
        demoChart.data.datasets[0].data = generateRandomData(12, 50, 200);
    } else if (currentChartType === 'users') {
        demoChart.data.datasets[0].data = generateRandomData(12, 1000, 5000);
    } else if (currentChartType === 'performance') {
        demoChart.data.datasets[0].data = generateRandomData(6, 80, 100);
    }
    
    demoChart.update('active');
}

// ========================================
// Scroll Indicator
// ========================================

function initScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (!scrollIndicator) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 200) {
            scrollIndicator.style.opacity = '0';
        } else {
            scrollIndicator.style.opacity = '1';
        }
    });
    
    scrollIndicator.addEventListener('click', () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth'
        });
    });
}

// ========================================
// Chat Button
// ========================================

function initChatButton() {
    const chatButton = document.querySelector('.chat-button');
    if (!chatButton) return;
    
    chatButton.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Chat functionality would open here!\n\nIn a real implementation, this would open a live chat widget or contact form.');
    });
}

// ========================================
// Form Handlers
// ========================================

function initFormHandlers() {
    // Handle all CTA buttons
    const ctaButtons = document.querySelectorAll('a[href="#trial"], a[href="#contact"]');
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const type = button.getAttribute('href') === '#trial' ? 'Free Trial' : 'Contact Sales';
            alert(`${type} Form\n\nIn a real implementation, this would open a form modal or redirect to a dedicated page.`);
        });
    });
}

// ========================================
// Performance Optimization
// ========================================

// Lazy loading for images (if any added later)
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// ========================================
// Initialization
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initNavbar();
    initHeroParticles();
    initHeroCharts();
    initStatsCounter();
    initAOS();
    initDemoChart();
    initScrollIndicator();
    initChatButton();
    initFormHandlers();
    initLazyLoading();
    
    console.log('DataVerse Pro initialized successfully! 🚀');
});

// Handle page visibility change
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        // Resume animations if needed
        console.log('Page visible - animations resumed');
    } else {
        // Pause animations to save resources
        console.log('Page hidden - animations paused');
    }
});

// Log performance metrics
window.addEventListener('load', () => {
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page loaded in ${pageLoadTime}ms`);
    }
});
