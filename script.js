// EventLitez JavaScript - Advanced Event Management System

class EventManager {
    constructor() {
        this.events = [];
        this.currentView = 'grid';
        this.searchQuery = '';
        this.categoryFilter = '';
        this.sortBy = 'date';
        
        this.init();
        this.loadSampleData();
    }

    init() {
        this.bindEvents();
        this.updateStats();
        this.setMinDate();
    }

    bindEvents() {
        // Navigation
        document.querySelector('.hamburger').addEventListener('click', this.toggleMobileMenu);
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.getAttribute('href').substring(1);
                this.scrollToSection(target);
            });
        });

        // Form submission
        document.getElementById('event-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.createEvent();
        });

        // Search and filters
        document.getElementById('search-input').addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase();
            this.filterAndDisplayEvents();
        });

        document.getElementById('category-filter').addEventListener('change', (e) => {
            this.categoryFilter = e.target.value;
            this.filterAndDisplayEvents();
        });

        // View toggle
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.toggleView(e.target.dataset.view);
            });
        });

        // Modal events
        document.getElementById('event-modal').addEventListener('click', (e) => {
            if (e.target.classList.contains('modal') || e.target.classList.contains('modal-close')) {
                this.closeModal();
            }
        });

        // Smooth scroll for hero buttons
        document.querySelectorAll('.hero-buttons .btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.textContent.includes('Browse') ? 'events' : 'create';
                this.scrollToSection(target);
            });
        });

        // Form reset
        document.querySelector('button[type="reset"]').addEventListener('click', (e) => {
            e.preventDefault();
            this.resetForm();
        });

        // Close modal with ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && document.getElementById('event-modal').style.display === 'block') {
                this.closeModal();
            }
        });
    }

    toggleMobileMenu() {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    }

    scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        const navHeight = document.querySelector('.navbar').offsetHeight;
        
        if (section) {
            const offsetTop = section.offsetTop - navHeight - 20;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
        
        // Close mobile menu if open
        document.querySelector('.nav-menu').classList.remove('active');
        document.querySelector('.hamburger').classList.remove('active');
    }

    setMinDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('event-date').setAttribute('min', today);
    }

    loadSampleData() {
        const sampleEvents = [
            {
                id: 1,
                name: "Tech Conference 2024",
                category: "conference",
                date: "2024-12-25",
                time: "09:00",
                location: "San Francisco Convention Center",
                description: "Join industry leaders for the biggest tech conference of the year. Discover the latest innovations, network with professionals, and gain insights into emerging technologies.",
                price: 299.99,
                capacity: 500,
                attendees: 0,
                createdAt: new Date()
            },
            {
                id: 2,
                name: "Web Development Workshop",
                category: "workshop",
                date: "2024-12-28",
                time: "14:00",
                location: "Downtown Learning Center",
                description: "Hands-on workshop covering modern web development techniques including React, Node.js, and deployment strategies. Perfect for beginners and intermediate developers.",
                price: 0,
                capacity: 30,
                attendees: 0,
                createdAt: new Date()
            },
            {
                id: 3,
                name: "Startup Networking Mixer",
                category: "networking",
                date: "2024-12-30",
                time: "18:00",
                location: "The Innovation Hub",
                description: "Connect with fellow entrepreneurs, investors, and startup enthusiasts. Share ideas, find potential co-founders, and build meaningful professional relationships.",
                price: 25.00,
                capacity: 100,
                attendees: 0,
                createdAt: new Date()
            },
            {
                id: 4,
                name: "New Year Music Festival",
                category: "entertainment",
                date: "2024-12-31",
                time: "20:00",
                location: "Central Park Amphitheater",
                description: "Ring in the new year with live music from top artists across multiple genres. Food trucks, art installations, and spectacular fireworks show at midnight.",
                price: 75.00,
                capacity: 2000,
                attendees: 0,
                createdAt: new Date()
            },
            {
                id: 5,
                name: "Marathon Training Session",
                category: "sports",
                date: "2025-01-05",
                time: "07:00",
                location: "Riverside Park",
                description: "Intensive training session for marathon preparation. Professional coaches will guide you through proper running techniques, pacing strategies, and injury prevention.",
                price: 15.00,
                capacity: 50,
                attendees: 0,
                createdAt: new Date()
            }
        ];

        this.events = sampleEvents;
        this.filterAndDisplayEvents();
        this.updateStats();
    }

    createEvent() {
        const form = document.getElementById('event-form');
        const formData = new FormData(form);
        
        // Validate form
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Create event object
        const event = {
            id: Date.now(),
            name: document.getElementById('event-name').value.trim(),
            category: document.getElementById('event-category').value,
            date: document.getElementById('event-date').value,
            time: document.getElementById('event-time').value,
            location: document.getElementById('event-location').value.trim(),
            description: document.getElementById('event-description').value.trim(),
            price: parseFloat(document.getElementById('event-price').value) || 0,
            capacity: parseInt(document.getElementById('event-capacity').value) || 0,
            attendees: 0,
            createdAt: new Date()
        };

        // Validate event date is not in the past
        const eventDate = new Date(`${event.date}T${event.time}`);
        if (eventDate <= new Date()) {
            this.showToast('Event date and time must be in the future', 'error');
            return;
        }

        // Add event to array
        this.events.unshift(event);
        
        // Reset form and update display
        this.resetForm();
        this.filterAndDisplayEvents();
        this.updateStats();
        
        // Show success message
        this.showToast('Event created successfully!');
        
        // Scroll to events section
        setTimeout(() => {
            this.scrollToSection('events');
        }, 1000);
    }

    resetForm() {
        document.getElementById('event-form').reset();
        
        // Add smooth reset animation
        const form = document.getElementById('event-form');
        form.style.opacity = '0.5';
        setTimeout(() => {
            form.style.opacity = '1';
        }, 200);
    }

    filterAndDisplayEvents() {
        let filteredEvents = this.events.filter(event => {
            const matchesSearch = !this.searchQuery || 
                event.name.toLowerCase().includes(this.searchQuery) ||
                event.location.toLowerCase().includes(this.searchQuery) ||
                event.description.toLowerCase().includes(this.searchQuery);
            
            const matchesCategory = !this.categoryFilter || event.category === this.categoryFilter;
            
            return matchesSearch && matchesCategory;
        });

        // Sort events by date
        filteredEvents.sort((a, b) => {
            const dateA = new Date(`${a.date}T${a.time}`);
            const dateB = new Date(`${b.date}T${b.time}`);
            return dateA - dateB;
        });

        this.displayEvents(filteredEvents);
    }

    displayEvents(events) {
        const container = document.getElementById('events-container');
        const emptyState = document.getElementById('empty-state');
        
        if (events.length === 0) {
            container.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }
        
        container.style.display = 'grid';
        emptyState.style.display = 'none';
        
        // Update container class based on view
        container.className = `events-container ${this.currentView === 'list' ? 'list-view' : ''}`;
        
        container.innerHTML = events.map(event => this.createEventCard(event)).join('');
        
        // Add click events to cards
        container.querySelectorAll('.event-card').forEach(card => {
            card.addEventListener('click', () => {
                const eventId = parseInt(card.dataset.eventId);
                this.showEventModal(eventId);
            });
        });

        // Animate cards
        container.querySelectorAll('.event-card').forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.transition = 'all 0.3s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }

    createEventCard(event) {
        const eventDate = new Date(`${event.date}T${event.time}`);
        const formattedDate = eventDate.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        const formattedTime = eventDate.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });

        const categoryIcons = {
            conference: 'fa-users',
            workshop: 'fa-tools',
            networking: 'fa-handshake',
            entertainment: 'fa-music',
            sports: 'fa-running',
            other: 'fa-calendar'
        };

        const categoryColors = {
            conference: '#6366f1',
            workshop: '#10b981',
            networking: '#f59e0b',
            entertainment: '#ef4444',
            sports: '#8b5cf6',
            other: '#6b7280'
        };

        const isListView = this.currentView === 'list';
        
        return `
            <div class="event-card ${isListView ? 'list-view' : ''}" data-event-id="${event.id}">
                <div class="event-image" style="background: linear-gradient(135deg, ${categoryColors[event.category]}, ${categoryColors[event.category]}88);">
                    <i class="fas ${categoryIcons[event.category]}"></i>
                </div>
                <div class="event-content">
                    <span class="event-category" style="background: ${categoryColors[event.category]}">
                        ${event.category}
                    </span>
                    <h3 class="event-title">${this.escapeHtml(event.name)}</h3>
                    <div class="event-meta">
                        <div class="event-meta-item">
                            <i class="fas fa-calendar-day"></i>
                            <span>${formattedDate}</span>
                        </div>
                        <div class="event-meta-item">
                            <i class="fas fa-clock"></i>
                            <span>${formattedTime}</span>
                        </div>
                        <div class="event-meta-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${this.escapeHtml(event.location)}</span>
                        </div>
                        ${event.capacity > 0 ? `
                            <div class="event-meta-item">
                                <i class="fas fa-users"></i>
                                <span>${event.attendees}/${event.capacity} attendees</span>
                            </div>
                        ` : ''}
                    </div>
                    ${event.description ? `
                        <p class="event-description">${this.escapeHtml(event.description)}</p>
                    ` : ''}
                    <div class="event-price ${event.price === 0 ? 'free' : ''}">
                        ${event.price === 0 ? 'Free' : `$${event.price.toFixed(2)}`}
                    </div>
                </div>
            </div>
        `;
    }

    toggleView(view) {
        this.currentView = view;
        
        // Update button states
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === view);
        });
        
        // Re-display events with new view
        this.filterAndDisplayEvents();
    }

    showEventModal(eventId) {
        const event = this.events.find(e => e.id === eventId);
        if (!event) return;

        const modal = document.getElementById('event-modal');
        const modalTitle = document.getElementById('modal-title');
        const modalBody = document.getElementById('modal-body');

        modalTitle.textContent = event.name;

        const eventDate = new Date(`${event.date}T${event.time}`);
        const formattedDate = eventDate.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        const formattedTime = eventDate.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });

        const isUpcoming = eventDate > new Date();
        const timeUntilEvent = this.getTimeUntilEvent(eventDate);

        modalBody.innerHTML = `
            <div style="margin-bottom: 1.5rem;">
                <span class="event-category" style="background: var(--primary-color);">
                    ${event.category}
                </span>
                ${isUpcoming ? `
                    <span style="background: var(--success); color: white; padding: 0.25rem 0.75rem; border-radius: var(--radius-sm); font-size: 0.75rem; font-weight: 600; margin-left: 0.5rem;">
                        ${timeUntilEvent}
                    </span>
                ` : ''}
            </div>
            
            <div style="display: grid; gap: 1rem; margin-bottom: 1.5rem;">
                <div style="display: flex; align-items: center; gap: 0.75rem;">
                    <div style="width: 2.5rem; height: 2.5rem; background: var(--primary-color); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">
                        <i class="fas fa-calendar-day"></i>
                    </div>
                    <div>
                        <div style="font-weight: 600; color: var(--gray-900);">${formattedDate}</div>
                        <div style="color: var(--gray-600); font-size: 0.875rem;">at ${formattedTime}</div>
                    </div>
                </div>
                
                <div style="display: flex; align-items: center; gap: 0.75rem;">
                    <div style="width: 2.5rem; height: 2.5rem; background: var(--secondary-color); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">
                        <i class="fas fa-map-marker-alt"></i>
                    </div>
                    <div>
                        <div style="font-weight: 600; color: var(--gray-900);">Location</div>
                        <div style="color: var(--gray-600); font-size: 0.875rem;">${this.escapeHtml(event.location)}</div>
                    </div>
                </div>
                
                <div style="display: flex; align-items: center; gap: 0.75rem;">
                    <div style="width: 2.5rem; height: 2.5rem; background: var(--warning); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">
                        <i class="fas fa-dollar-sign"></i>
                    </div>
                    <div>
                        <div style="font-weight: 600; color: var(--gray-900);">Price</div>
                        <div style="color: var(--gray-600); font-size: 0.875rem;">
                            ${event.price === 0 ? 'Free' : `$${event.price.toFixed(2)}`}
                        </div>
                    </div>
                </div>
                
                ${event.capacity > 0 ? `
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <div style="width: 2.5rem; height: 2.5rem; background: var(--primary-light); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">
                            <i class="fas fa-users"></i>
                        </div>
                        <div>
                            <div style="font-weight: 600; color: var(--gray-900);">Capacity</div>
                            <div style="color: var(--gray-600); font-size: 0.875rem;">
                                ${event.attendees}/${event.capacity} attendees
                                ${event.capacity > 0 ? `(${Math.round((event.attendees/event.capacity)*100)}% full)` : ''}
                            </div>
                        </div>
                    </div>
                ` : ''}
            </div>
            
            ${event.description ? `
                <div style="margin-bottom: 1.5rem;">
                    <h4 style="font-weight: 600; color: var(--gray-900); margin-bottom: 0.5rem;">About This Event</h4>
                    <p style="color: var(--gray-600); line-height: 1.6;">${this.escapeHtml(event.description)}</p>
                </div>
            ` : ''}
            
            <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
                ${isUpcoming ? `
                    <button class="btn btn-primary" onclick="eventManager.registerForEvent(${event.id})" style="flex: 1; min-width: 120px;">
                        <i class="fas fa-ticket-alt"></i>
                        ${event.price === 0 ? 'Register Free' : 'Buy Ticket'}
                    </button>
                ` : ''}
                <button class="btn btn-secondary" onclick="eventManager.shareEvent(${event.id})" style="flex: 1; min-width: 120px;">
                    <i class="fas fa-share"></i>
                    Share Event
                </button>
            </div>
        `;

        modal.style.display = 'block';
        
        // Add animation
        setTimeout(() => {
            modal.querySelector('.modal-content').style.transform = 'translate(-50%, -50%) scale(1)';
            modal.querySelector('.modal-content').style.opacity = '1';
        }, 10);
    }

    closeModal() {
        const modal = document.getElementById('event-modal');
        const modalContent = modal.querySelector('.modal-content');
        
        modalContent.style.transform = 'translate(-50%, -50%) scale(0.9)';
        modalContent.style.opacity = '0';
        
        setTimeout(() => {
            modal.style.display = 'none';
        }, 200);
    }

    registerForEvent(eventId) {
        const event = this.events.find(e => e.id === eventId);
        if (!event) return;

        if (event.capacity > 0 && event.attendees >= event.capacity) {
            this.showToast('Sorry, this event is full!', 'error');
            return;
        }

        // Simulate registration
        event.attendees++;
        this.showToast('Successfully registered for the event!', 'success');
        this.closeModal();
        this.filterAndDisplayEvents();
        this.updateStats();
    }

    shareEvent(eventId) {
        const event = this.events.find(e => e.id === eventId);
        if (!event) return;

        if (navigator.share) {
            navigator.share({
                title: event.name,
                text: `Check out this event: ${event.name}`,
                url: window.location.href
            });
        } else {
            // Fallback to copying to clipboard
            const eventUrl = `${window.location.href}#event-${eventId}`;
            navigator.clipboard.writeText(eventUrl).then(() => {
                this.showToast('Event link copied to clipboard!');
            }).catch(() => {
                this.showToast('Unable to copy link', 'error');
            });
        }
    }

    getTimeUntilEvent(eventDate) {
        const now = new Date();
        const timeDiff = eventDate - now;
        
        if (timeDiff <= 0) return 'Past Event';
        
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        
        if (days > 0) {
            return `${days} day${days > 1 ? 's' : ''} to go`;
        } else if (hours > 0) {
            return `${hours} hour${hours > 1 ? 's' : ''} to go`;
        } else {
            const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
            return `${minutes} minute${minutes > 1 ? 's' : ''} to go`;
        }
    }

    updateStats() {
        const totalEvents = this.events.length;
        const upcomingEvents = this.events.filter(event => {
            const eventDate = new Date(`${event.date}T${event.time}`);
            return eventDate > new Date();
        }).length;

        // Animate counters
        this.animateCounter('total-events', totalEvents);
        this.animateCounter('upcoming-events', upcomingEvents);
    }

    animateCounter(elementId, targetValue) {
        const element = document.getElementById(elementId);
        const startValue = parseInt(element.textContent) || 0;
        const increment = targetValue > startValue ? 1 : -1;
        const duration = 1000;
        const stepTime = Math.abs(Math.floor(duration / (targetValue - startValue)));

        if (startValue === targetValue) return;

        const timer = setInterval(() => {
            const currentValue = parseInt(element.textContent);
            if (
                (increment > 0 && currentValue >= targetValue) ||
                (increment < 0 && currentValue <= targetValue)
            ) {
                element.textContent = targetValue;
                clearInterval(timer);
            } else {
                element.textContent = currentValue + increment;
            }
        }, stepTime);
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById('success-toast');
        const toastMessage = document.getElementById('toast-message');
        const toastIcon = toast.querySelector('i');

        toastMessage.textContent = message;

        // Update icon and color based on type
        if (type === 'error') {
            toast.style.background = 'var(--error)';
            toastIcon.className = 'fas fa-exclamation-circle';
        } else if (type === 'warning') {
            toast.style.background = 'var(--warning)';
            toastIcon.className = 'fas fa-exclamation-triangle';
        } else {
            toast.style.background = 'var(--success)';
            toastIcon.className = 'fas fa-check-circle';
        }

        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
}

// Utility functions
window.scrollToSection = function(sectionId) {
    if (window.eventManager) {
        window.eventManager.scrollToSection(sectionId);
    }
};

// Smooth scroll behavior
document.addEventListener('DOMContentLoaded', () => {
    // Initialize EventManager
    window.eventManager = new EventManager();
    
    // Add scroll effects
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Navbar background opacity
        if (scrollTop > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = 'var(--shadow-lg)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
        
        // Update active nav link based on scroll position
        const sections = ['home', 'events', 'create', 'about'];
        let currentSection = 'home';
        
        sections.forEach(sectionId => {
            const section = document.getElementById(sectionId);
            if (section) {
                const rect = section.getBoundingClientRect();
                if (rect.top <= 100 && rect.bottom >= 100) {
                    currentSection = sectionId;
                }
            }
        });
        
        // Update nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${currentSection}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        lastScrollTop = scrollTop;
    });
    
    // Add intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe sections for animations
    document.querySelectorAll('.section-header, .feature-card').forEach(el => {
        observer.observe(el);
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !hamburger.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
    
    // Handle browser back/forward buttons
    window.addEventListener('popstate', () => {
        const hash = window.location.hash.substring(1);
        if (hash && document.getElementById(hash)) {
            window.eventManager.scrollToSection(hash);
        }
    });
});

// Performance optimization: Debounce scroll events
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

// Add loading state management
class LoadingManager {
    static show(element) {
        element.classList.add('loading');
    }
    
    static hide(element) {
        element.classList.remove('loading');
    }
}

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { EventManager, LoadingManager };
}