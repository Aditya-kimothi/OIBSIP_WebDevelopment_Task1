/* ==========================================================================
   Gusto Premium Food Landing Page JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // -----------------------------------------
    // 1. Sticky Navigation Header
    // -----------------------------------------
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // -----------------------------------------
    // 2. Mobile Menu Navigation Toggle
    // -----------------------------------------
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        mobileToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
    };

    mobileToggle.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Close mobile menu on link click
            mobileToggle.classList.remove('open');
            navMenu.classList.remove('open');

            // Set active class
            navLinks.forEach(el => el.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // -----------------------------------------
    // 3. Scroll spy - Active Nav Highlight
    // -----------------------------------------
    const sections = document.querySelectorAll('section');
    
    const highlightNav = () => {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add('active');
            } else {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove('active');
            }
        });
    };

    window.addEventListener('scroll', highlightNav);

    // -----------------------------------------
    // 4. Menu Category Filtering
    // -----------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active filter button
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            menuItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    // Show item
                    item.style.display = 'flex';
                    // Force a reflow to restart transition
                    void item.offsetWidth;
                    item.classList.add('show');
                } else {
                    // Hide item
                    item.classList.remove('show');
                    item.style.display = 'none';
                }
            });
        });
    });

    // -----------------------------------------
    // 5. Testimonial Slider System
    // -----------------------------------------
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('sliderPrev');
    const nextBtn = document.getElementById('sliderNext');
    let currentSlide = 0;
    let autoSlideInterval;

    const showSlide = (index) => {
        // Handle boundaries
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        // Toggle active states
        slides.forEach((slide, idx) => {
            slide.classList.toggle('active', idx === currentSlide);
        });

        dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === currentSlide);
        });
    };

    const nextSlide = () => showSlide(currentSlide + 1);
    const prevSlide = () => showSlide(currentSlide - 1);

    // Arrow Event Listeners
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoSlide();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoSlide();
    });

    // Dot Event Listeners
    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const slideIndex = parseInt(e.target.getAttribute('data-slide'));
            showSlide(slideIndex);
            resetAutoSlide();
        });
    });

    // Auto sliding setup
    const startAutoSlide = () => {
        autoSlideInterval = setInterval(nextSlide, 5000);
    };

    const resetAutoSlide = () => {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    };

    startAutoSlide();

    // -----------------------------------------
    // 6. Table Reservation Form & Confirmation Modal
    // -----------------------------------------
    const reservationForm = document.getElementById('reservationForm');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const modalConfirmBtn = document.getElementById('modalConfirmBtn');
    const modalDetails = document.getElementById('modalDetails');

    // Set minimum date to today
    const bookingDateInput = document.getElementById('bookingDate');
    if (bookingDateInput) {
        const today = new Date().toISOString().split('T')[0];
        bookingDateInput.min = today;
        bookingDateInput.value = today;
    }

    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get values
        const name = document.getElementById('bookingName').value;
        const email = document.getElementById('bookingEmail').value;
        const guests = document.getElementById('bookingGuests').value;
        const date = document.getElementById('bookingDate').value;
        const timeSlot = document.getElementById('bookingTime').value;

        // Format Date nicely
        const formattedDate = new Date(date).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Inject reservation details
        modalDetails.innerHTML = `
            <p><strong>Guest Name:</strong> <span>${name}</span></p>
            <p><strong>Guests Count:</strong> <span>${guests} Persons</span></p>
            <p><strong>Reservation Date:</strong> <span>${formattedDate}</span></p>
            <p><strong>Scheduled Time:</strong> <span>${timeSlot} PM</span></p>
            <p><strong>Reference Code:</strong> <span style="font-family: monospace; font-weight: 700; color: #D4AF37;">GST-${Math.floor(100000 + Math.random() * 900000)}</span></p>
        `;

        // Display Modal
        modalOverlay.classList.add('open');

        // Reset reservation form
        reservationForm.reset();
        if (bookingDateInput) {
            bookingDateInput.value = today;
        }
    });

    // Close Modal Events
    const closeModal = () => {
        modalOverlay.classList.remove('open');
    };

    modalClose.addEventListener('click', closeModal);
    modalConfirmBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // -----------------------------------------
    // 7. Interactive Sliding Cart/Order Panel
    // -----------------------------------------
    let cart = [];

    const orderPanel = document.getElementById('orderPanel');
    const panelClose = document.getElementById('panelClose');
    const floatingOrderTrigger = document.getElementById('floatingOrderTrigger');
    const triggerCount = document.getElementById('triggerCount');
    const panelItems = document.getElementById('panelItems');
    const panelFooter = document.getElementById('panelFooter');
    const panelTotal = document.getElementById('panelTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');

    // Toggle Order Panel
    const toggleOrderPanel = () => {
        orderPanel.classList.toggle('open');
    };

    floatingOrderTrigger.addEventListener('click', toggleOrderPanel);
    panelClose.addEventListener('click', toggleOrderPanel);

    // Add Item to Order Selection
    const addToOrder = (title, price, imgSource) => {
        // Check if item already exists
        const existingItem = cart.find(item => item.title === title);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                title: title,
                price: parseFloat(price.replace('$', '')),
                img: imgSource,
                quantity: 1
            });
        }

        updateCartUI();
        
        // Open panel so user sees it was added
        orderPanel.classList.add('open');
    };

    // Remove Item from Order Selection
    const removeFromCart = (title) => {
        cart = cart.filter(item => item.title !== title);
        updateCartUI();
    };

    // Update Cart panel DOM and count badge
    const updateCartUI = () => {
        // Update Floating Trigger Badge Count
        const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        triggerCount.textContent = totalItemsCount;

        // If cart is empty
        if (cart.length === 0) {
            panelItems.innerHTML = `<p class="empty-message">No signature dishes added to your selection yet.</p>`;
            panelFooter.style.display = 'none';
            return;
        }

        // Render items
        panelItems.innerHTML = '';
        let totalSum = 0;

        cart.forEach(item => {
            totalSum += item.price * item.quantity;
            
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <img src="${item.img}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4>${item.title}</h4>
                    <p>${item.quantity}x - $${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <button class="cart-item-remove" data-title="${item.title}">Remove</button>
            `;
            panelItems.appendChild(itemElement);
        });

        // Add event listeners to remove buttons
        const removeButtons = panelItems.querySelectorAll('.cart-item-remove');
        removeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const titleToRemove = btn.getAttribute('data-title');
                removeFromCart(titleToRemove);
            });
        });

        // Update Total and show footer
        panelTotal.textContent = `$${totalSum.toFixed(2)}`;
        panelFooter.style.display = 'block';
    };

    // Attach order actions to all menu card buttons
    const menuOrderBtns = document.querySelectorAll('.order-btn');
    menuOrderBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const menuItemElement = btn.closest('.menu-item');
            const title = menuItemElement.querySelector('.menu-item-title').textContent;
            const price = menuItemElement.querySelector('.menu-price').textContent;
            const imgSource = menuItemElement.querySelector('.menu-img').src;

            // Trigger action
            addToOrder(title, price, imgSource);

            // Give a visual feedback in button
            const originalText = btn.textContent;
            btn.textContent = 'Added! ✓';
            btn.style.color = '#10B981'; // green color
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.color = '';
            }, 1500);
        });
    });

    // Checkout Button
    checkoutBtn.addEventListener('click', () => {
        alert('Thank you for choosing Gusto! In a production setting, this would open a premium checkout drawer. Your order is mock-placed!');
        cart = [];
        updateCartUI();
        toggleOrderPanel();
    });

    // -----------------------------------------
    // 8. Scroll Reveal Intersection Observer
    // -----------------------------------------
    // Add reveal-item classes to sections for animated entries
    const experienceCards = document.querySelectorAll('.feature-card');
    const chefVisual = document.querySelector('.chef-visual');
    const chefContent = document.querySelector('.chef-content');
    const reservationInfo = document.querySelector('.reservation-info');
    const reservationFormCard = document.querySelector('.reservation-card-form');

    const elementsToReveal = [
        ...experienceCards,
        chefVisual,
        chefContent,
        reservationInfo,
        reservationFormCard
    ];

    // Add classes dynamically so CSS transitions take effect
    elementsToReveal.forEach(el => {
        if (el) el.classList.add('reveal-item');
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    elementsToReveal.forEach(el => {
        if (el) revealObserver.observe(el);
    });

    // -----------------------------------------
    // 9. Newsletter Subscription Handler
    // -----------------------------------------
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input');
            alert(`Succesfully subscribed: ${emailInput.value}! Welcome to the Gusto Epicurean Society.`);
            newsletterForm.reset();
        });
    }
});
