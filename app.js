// Application State
class AppState {
    constructor() {
        this.currentUser = null;
        this.isAuthenticated = false;
        this.selectedCar = null;
        this.bookingData = {
            car: null,
            dates: null,
            addons: [],
            total: 0
        };
        this.bookings = [];
        this.currentStep = 1;
    }

    setUser(user) {
        this.currentUser = user;
        this.isAuthenticated = true;
        this.updateUI();
    }

    logout() {
        this.currentUser = null;
        this.isAuthenticated = false;
        this.updateUI();
    }

    updateUI() {
        const loginBtn = document.getElementById('login-btn');
        const signupBtn = document.getElementById('signup-btn');
        const userMenu = document.getElementById('user-menu');
        const userName = document.getElementById('user-name');

        if (this.isAuthenticated && this.currentUser) {
            loginBtn.style.display = 'none';
            signupBtn.style.display = 'none';
            userMenu.classList.remove('hidden');
            userName.textContent = this.currentUser.name;
        } else {
            loginBtn.style.display = 'inline-flex';
            signupBtn.style.display = 'inline-flex';
            userMenu.classList.add('hidden');
        }
    }
}

// Sample Data
const appData = {
    cars: [
        {
            id: "car_001",
            make: "Toyota",
            model: "Camry",
            year: 2023,
            category: "Economy",
            dailyRate: 45,
            weeklyRate: 280,
            monthlyRate: 1050,
            transmission: "Automatic",
            fuelType: "Petrol",
            seating: 5,
            mileage: "32 MPG",
            features: ["Air Conditioning", "Bluetooth", "Backup Camera", "USB Charging", "Cruise Control"],
            images: ["https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=500&h=300&fit=crop&auto=format"],
            available: true,
            location: "Downtown Office",
            rating: 4.5,
            reviewCount: 128,
            description: "Reliable and fuel-efficient sedan perfect for city driving and business trips."
        },
        {
            id: "car_002",
            make: "BMW",
            model: "X5",
            year: 2023,
            category: "Luxury",
            dailyRate: 120,
            weeklyRate: 750,
            monthlyRate: 2800,
            transmission: "Automatic",
            fuelType: "Petrol",
            seating: 7,
            mileage: "28 MPG",
            features: ["Leather Seats", "Sunroof", "Premium Audio", "Navigation", "Heated Seats", "Lane Assist"],
            images: ["https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500&h=300&fit=crop&auto=format"],
            available: true,
            location: "Airport Terminal",
            rating: 4.8,
            reviewCount: 89,
            description: "Premium luxury SUV with advanced features and superior comfort for special occasions."
        },
        {
            id: "car_003",
            make: "Tesla",
            model: "Model 3",
            year: 2023,
            category: "Electric",
            dailyRate: 95,
            weeklyRate: 580,
            monthlyRate: 2200,
            transmission: "Automatic",
            fuelType: "Electric",
            seating: 5,
            mileage: "120 MPGe",
            features: ["Autopilot", "Premium Audio", "Supercharging", "Glass Roof", "Mobile Connectivity", "Over-the-Air Updates"],
            images: ["https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=500&h=300&fit=crop&auto=format"],
            available: true,
            location: "City Center",
            rating: 4.9,
            reviewCount: 156,
            description: "Cutting-edge electric vehicle with autopilot and the latest technology innovations."
        },
        {
            id: "car_004",
            make: "Honda",
            model: "CR-V",
            year: 2023,
            category: "SUV",
            dailyRate: 65,
            weeklyRate: 400,
            monthlyRate: 1500,
            transmission: "Automatic",
            fuelType: "Petrol",
            seating: 5,
            mileage: "30 MPG",
            features: ["All-Wheel Drive", "Apple CarPlay", "Safety Sense", "Power Tailgate", "Cargo Space"],
            images: ["https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&h=300&fit=crop&auto=format"],
            available: true,
            location: "North Station",
            rating: 4.6,
            reviewCount: 203,
            description: "Versatile SUV perfect for family trips and outdoor adventures with ample cargo space."
        },
        {
            id: "car_005",
            make: "Ford",
            model: "Mustang",
            year: 2023,
            category: "Sports",
            dailyRate: 85,
            weeklyRate: 520,
            monthlyRate: 1950,
            transmission: "Manual",
            fuelType: "Petrol",
            seating: 4,
            mileage: "25 MPG",
            features: ["V8 Engine", "Sport Suspension", "Performance Tires", "Brembo Brakes", "Racing Stripes"],
            images: ["https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=500&h=300&fit=crop&auto=format"],
            available: true,
            location: "Downtown Office",
            rating: 4.7,
            reviewCount: 95,
            description: "Iconic American muscle car with thrilling performance and classic styling."
        },
        {
            id: "car_006",
            make: "Nissan",
            model: "Leaf",
            year: 2023,
            category: "Electric",
            dailyRate: 55,
            weeklyRate: 350,
            monthlyRate: 1300,
            transmission: "Automatic",
            fuelType: "Electric",
            seating: 5,
            mileage: "110 MPGe",
            features: ["Eco Mode", "Regenerative Braking", "Mobile App Control", "Quick Charge", "Climate Control"],
            images: ["https://images.unsplash.com/photo-1593941707882-a5bac6861d75?w=500&h=300&fit=crop&auto=format"],
            available: true,
            location: "City Center",
            rating: 4.3,
            reviewCount: 167,
            description: "Affordable electric vehicle perfect for eco-conscious city commuting."
        }
    ],
    addons: [
        { id: "gps", name: "GPS Navigation", price: 8, type: "daily", description: "Turn-by-turn navigation system" },
        { id: "child_seat", name: "Child Safety Seat", price: 12, type: "daily", description: "Safety seat for children under 8" },
        { id: "insurance", name: "Full Coverage Insurance", price: 25, type: "daily", description: "Complete damage and theft protection" },
        { id: "driver", name: "Additional Driver", price: 15, type: "total", description: "Add a second authorized driver" },
        { id: "wifi", name: "Mobile WiFi Hotspot", price: 10, type: "daily", description: "High-speed internet on the go" }
    ]
};

// Initialize App State
const appState = new AppState();

// Utility Functions
const showToast = (message, type = 'info', title = '') => {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    toast.innerHTML = `
        <div class="toast-icon">${icons[type]}</div>
        <div class="toast-content">
            ${title ? `<div class="toast-title">${title}</div>` : ''}
            <div class="toast-message">${message}</div>
        </div>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => {
            if (container.contains(toast)) {
                container.removeChild(toast);
            }
        }, 300);
    }, 3000);
};

const showLoading = () => {
    document.getElementById('loading-overlay').classList.remove('hidden');
};

const hideLoading = () => {
    document.getElementById('loading-overlay').classList.add('hidden');
};

const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
};

const calculateDays = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

// Modal Management
class ModalManager {
    static show(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }

    static hide(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }

    static hideAll() {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.classList.add('hidden');
        });
        document.body.style.overflow = '';
    }
}

// Car Management
class CarManager {
    static renderCarCard(car, container) {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.addEventListener('click', () => this.showCarDetails(car.id));
        
        carCard.innerHTML = `
            <div class="car-card__image">
                <img src="${car.images[0]}" alt="${car.make} ${car.model}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="image-placeholder" style="display: none; height: 200px; background: var(--color-bg-1); align-items: center; justify-content: center; color: var(--color-text-secondary);">
                    🚗 ${car.make} ${car.model}
                </div>
                <div class="car-card__badge">${car.category}</div>
            </div>
            <div class="car-card__content">
                <div class="car-card__header">
                    <div>
                        <h3 class="car-card__title">${car.make} ${car.model}</h3>
                        <p class="car-card__category">${car.year} • ${car.location}</p>
                    </div>
                    <div class="car-card__price">
                        <span class="car-card__amount">${formatCurrency(car.dailyRate)}</span>
                        <span class="car-card__period">/day</span>
                    </div>
                </div>
                <div class="car-card__specs">
                    <div class="car-card__spec">🚗 ${car.transmission}</div>
                    <div class="car-card__spec">⛽ ${car.fuelType}</div>
                    <div class="car-card__spec">👥 ${car.seating} seats</div>
                    <div class="car-card__spec">📊 ${car.mileage}</div>
                </div>
                <div class="car-card__rating">
                    <span class="rating">⭐ ${car.rating}</span>
                    <span>(${car.reviewCount} reviews)</span>
                </div>
                <div class="car-card__features">
                    <div class="features-list">
                        ${car.features.slice(0, 3).map(feature => 
                            `<span class="feature-tag">${feature}</span>`
                        ).join('')}
                        ${car.features.length > 3 ? `<span class="feature-tag">+${car.features.length - 3} more</span>` : ''}
                    </div>
                </div>
                <div class="car-card__footer">
                    <button class="btn btn--outline btn--full-width" onclick="event.stopPropagation(); CarManager.showCarDetails('${car.id}')">View Details</button>
                </div>
            </div>
        `;
        
        container.appendChild(carCard);
    }

    static showCarDetails(carId) {
        const car = appData.cars.find(c => c.id === carId);
        if (!car) return;

        appState.selectedCar = car;
        
        // Populate modal with car details
        document.getElementById('modal-car-title').textContent = `${car.make} ${car.model}`;
        
        const modalImage = document.getElementById('modal-car-image');
        modalImage.src = car.images[0];
        modalImage.alt = `${car.make} ${car.model}`;
        modalImage.onerror = function() {
            this.style.display = 'none';
            const placeholder = document.createElement('div');
            placeholder.style.cssText = 'height: 300px; background: var(--color-bg-1); display: flex; align-items: center; justify-content: center; color: var(--color-text-secondary); border-radius: var(--radius-base);';
            placeholder.innerHTML = `🚗 ${car.make} ${car.model}`;
            this.parentNode.appendChild(placeholder);
        };
        
        document.getElementById('modal-car-category').textContent = car.category;
        document.getElementById('modal-car-transmission').textContent = car.transmission;
        document.getElementById('modal-car-fuel').textContent = car.fuelType;
        document.getElementById('modal-car-seating').textContent = `${car.seating} people`;
        document.getElementById('modal-car-mileage').textContent = car.mileage;
        document.getElementById('modal-car-location').textContent = car.location;
        document.getElementById('modal-car-price').textContent = formatCurrency(car.dailyRate);
        document.getElementById('modal-car-weekly').textContent = `${formatCurrency(car.weeklyRate)}/week`;
        document.getElementById('modal-car-monthly').textContent = `${formatCurrency(car.monthlyRate)}/month`;
        document.getElementById('modal-car-description').textContent = car.description;
        document.getElementById('modal-car-rating').textContent = `⭐ ${car.rating}`;
        document.getElementById('modal-car-reviews').textContent = `(${car.reviewCount} reviews)`;
        
        // Populate features
        const featuresList = document.getElementById('modal-car-features');
        featuresList.innerHTML = car.features.map(feature => `<li>${feature}</li>`).join('');
        
        ModalManager.show('car-modal');
    }

    static filterCars() {
        const category = document.getElementById('category-filter').value;
        const transmission = document.getElementById('transmission-filter').value;
        const fuel = document.getElementById('fuel-filter').value;
        const search = document.getElementById('search-filter').value.toLowerCase();
        
        let filteredCars = appData.cars.filter(car => {
            const matchesCategory = !category || car.category === category;
            const matchesTransmission = !transmission || car.transmission === transmission;
            const matchesFuel = !fuel || car.fuelType === fuel;
            const matchesSearch = !search || 
                car.make.toLowerCase().includes(search) || 
                car.model.toLowerCase().includes(search);
            
            return matchesCategory && matchesTransmission && matchesFuel && matchesSearch;
        });
        
        this.renderCars(filteredCars);
    }

    static renderCars(cars = appData.cars) {
        const container = document.getElementById('cars-grid');
        const loading = document.getElementById('cars-loading');
        
        // Show loading
        loading.classList.remove('hidden');
        container.innerHTML = '';
        
        // Simulate loading delay
        setTimeout(() => {
            loading.classList.add('hidden');
            
            if (cars.length === 0) {
                container.innerHTML = `
                    <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
                        <h3>No cars found</h3>
                        <p>Try adjusting your filters or search terms.</p>
                        <button class="btn btn--primary" onclick="CarManager.clearFilters()">Clear Filters</button>
                    </div>
                `;
                return;
            }
            
            cars.forEach(car => this.renderCarCard(car, container));
        }, 500);
    }

    static renderFeaturedCars() {
        const container = document.getElementById('featured-cars-grid');
        // Get top 3 rated cars for featured section
        const featuredCars = appData.cars
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 3);
        
        container.innerHTML = ''; // Clear container first
        featuredCars.forEach(car => this.renderCarCard(car, container));
    }

    static clearFilters() {
        document.getElementById('category-filter').value = '';
        document.getElementById('transmission-filter').value = '';
        document.getElementById('fuel-filter').value = '';
        document.getElementById('search-filter').value = '';
        this.renderCars();
    }
}

// Booking Management
class BookingManager {
    static startBooking() {
        if (!appState.selectedCar) {
            showToast('Please select a car first', 'error');
            return;
        }

        appState.bookingData = {
            car: appState.selectedCar,
            dates: null,
            addons: [],
            total: 0
        };
        appState.currentStep = 1;

        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        const pickupInput = document.getElementById('pickup-date');
        const returnInput = document.getElementById('return-date');
        
        pickupInput.min = today;
        returnInput.min = today;
        pickupInput.value = '';
        returnInput.value = '';
        
        this.updateBookingSteps();
        ModalManager.hide('car-modal');
        ModalManager.show('booking-modal');
    }

    static updateBookingSteps() {
        // Update step indicators
        document.querySelectorAll('.step').forEach((step, index) => {
            step.classList.toggle('active', index + 1 <= appState.currentStep);
        });

        // Show current step
        document.querySelectorAll('.booking-step').forEach((step, index) => {
            step.classList.toggle('active', index + 1 === appState.currentStep);
        });

        // Update navigation buttons
        const prevBtn = document.getElementById('booking-prev');
        const nextBtn = document.getElementById('booking-next');
        
        prevBtn.style.display = appState.currentStep > 1 ? 'inline-flex' : 'none';
        nextBtn.textContent = appState.currentStep === 3 ? 'Confirm Booking' : 'Next';
    }

    static nextStep() {
        if (appState.currentStep === 1) {
            if (!this.validateDates()) return;
            this.calculateRental();
            this.renderAddons();
        } else if (appState.currentStep === 2) {
            this.collectAddons();
            this.renderBookingSummary();
        } else if (appState.currentStep === 3) {
            this.confirmBooking();
            return;
        }

        appState.currentStep++;
        this.updateBookingSteps();
    }

    static prevStep() {
        if (appState.currentStep > 1) {
            appState.currentStep--;
            this.updateBookingSteps();
        }
    }

    static validateDates() {
        const pickupDate = document.getElementById('pickup-date').value;
        const returnDate = document.getElementById('return-date').value;

        if (!pickupDate || !returnDate) {
            showToast('Please select both pickup and return dates', 'error');
            return false;
        }

        const pickup = new Date(pickupDate);
        const returnD = new Date(returnDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (pickup < today) {
            showToast('Pickup date cannot be in the past', 'error');
            return false;
        }

        if (pickup >= returnD) {
            showToast('Return date must be after pickup date', 'error');
            return false;
        }

        appState.bookingData.dates = { pickup: pickupDate, return: returnDate };
        return true;
    }

    static calculateRental() {
        const { pickup, return: returnDate } = appState.bookingData.dates;
        const days = calculateDays(pickup, returnDate);
        const car = appState.bookingData.car;
        
        let dailyRate = car.dailyRate;
        
        // Apply weekly/monthly discounts
        if (days >= 30) {
            dailyRate = car.monthlyRate / 30;
        } else if (days >= 7) {
            dailyRate = car.weeklyRate / 7;
        }

        const baseTotal = days * dailyRate;
        appState.bookingData.baseTotal = baseTotal;
        appState.bookingData.days = days;

        this.updateRentalSummary();
    }

    static updateRentalSummary() {
        const { car, dates, days, baseTotal } = appState.bookingData;
        const summary = document.getElementById('rental-summary');
        
        summary.innerHTML = `
            <h4>Rental Summary</h4>
            <div class="rental-details">
                <p><strong>${car.make} ${car.model}</strong></p>
                <p>📅 ${dates.pickup} to ${dates.return}</p>
                <p>📊 ${days} day${days !== 1 ? 's' : ''}</p>
                <p><strong>Base Total: ${formatCurrency(baseTotal)}</strong></p>
            </div>
        `;
    }

    static renderAddons() {
        const container = document.getElementById('addons-list');
        container.innerHTML = appData.addons.map(addon => `
            <div class="addon-item">
                <input type="checkbox" id="addon-${addon.id}" value="${addon.id}">
                <div class="addon-info">
                    <div class="addon-name">${addon.name}</div>
                    <div class="addon-description">${addon.description}</div>
                </div>
                <div class="addon-price">
                    ${formatCurrency(addon.price)}${addon.type === 'daily' ? '/day' : ' total'}
                </div>
            </div>
        `).join('');
    }

    static collectAddons() {
        const selectedAddons = [];
        appData.addons.forEach(addon => {
            const checkbox = document.getElementById(`addon-${addon.id}`);
            if (checkbox && checkbox.checked) {
                selectedAddons.push(addon);
            }
        });
        
        appState.bookingData.addons = selectedAddons;
        this.calculateTotal();
    }

    static calculateTotal() {
        const { baseTotal, days, addons } = appState.bookingData;
        let addonsTotal = 0;

        addons.forEach(addon => {
            if (addon.type === 'daily') {
                addonsTotal += addon.price * days;
            } else {
                addonsTotal += addon.price;
            }
        });

        appState.bookingData.addonsTotal = addonsTotal;
        appState.bookingData.total = baseTotal + addonsTotal;
    }

    static renderBookingSummary() {
        const { car, dates, days, baseTotal, addons, addonsTotal, total } = appState.bookingData;
        const summary = document.getElementById('booking-summary');
        
        summary.innerHTML = `
            <div class="summary-section">
                <h4>Vehicle</h4>
                <p><strong>${car.make} ${car.model}</strong> (${car.category})</p>
                <p>📍 ${car.location}</p>
            </div>
            
            <div class="summary-section">
                <h4>Rental Period</h4>
                <p>📅 ${dates.pickup} to ${dates.return}</p>
                <p>📊 ${days} day${days !== 1 ? 's' : ''}</p>
            </div>
            
            <div class="summary-section">
                <h4>Pricing</h4>
                <p>Base rental: ${formatCurrency(baseTotal)}</p>
                ${addons.length > 0 ? `
                    <p>Add-ons:</p>
                    <ul style="margin-left: 1rem;">
                        ${addons.map(addon => `
                            <li>${addon.name}: ${formatCurrency(addon.type === 'daily' ? addon.price * days : addon.price)}</li>
                        `).join('')}
                    </ul>
                ` : ''}
                <p><strong>Total: ${formatCurrency(total)}</strong></p>
            </div>
        `;
    }

    static async confirmBooking() {
        if (!appState.isAuthenticated) {
            showToast('Please login to complete your booking', 'warning');
            ModalManager.hide('booking-modal');
            ModalManager.show('auth-modal');
            return;
        }

        showLoading();

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            const booking = {
                id: `booking_${Date.now()}`,
                ...appState.bookingData,
                userId: appState.currentUser.id,
                status: 'confirmed',
                createdAt: new Date().toISOString()
            };

            appState.bookings.push(booking);
            
            hideLoading();
            ModalManager.hideAll();
            showToast('Booking confirmed successfully!', 'success', 'Success');
            
            // Reset booking data
            appState.bookingData = { car: null, dates: null, addons: [], total: 0 };
            appState.currentStep = 1;
            
        } catch (error) {
            hideLoading();
            showToast('Failed to confirm booking. Please try again.', 'error', 'Error');
        }
    }
}

// Authentication Management
class AuthManager {
    static showLogin() {
        document.getElementById('auth-title').textContent = 'Login';
        document.getElementById('login-form').classList.remove('hidden');
        document.getElementById('signup-form').classList.add('hidden');
        document.getElementById('auth-switch-text').innerHTML = 
            'Don\'t have an account? <a href="#" id="auth-switch-link">Sign up here</a>';
        ModalManager.show('auth-modal');
    }

    static showSignup() {
        document.getElementById('auth-title').textContent = 'Sign Up';
        document.getElementById('login-form').classList.add('hidden');
        document.getElementById('signup-form').classList.remove('hidden');
        document.getElementById('auth-switch-text').innerHTML = 
            'Already have an account? <a href="#" id="auth-switch-link">Login here</a>';
        ModalManager.show('auth-modal');
    }

    static switchAuthMode() {
        const title = document.getElementById('auth-title').textContent;
        if (title === 'Login') {
            this.showSignup();
        } else {
            this.showLogin();
        }
    }

    static async handleLogin(email, password) {
        showLoading();
        
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Demo mode - accept any email/password
            const user = {
                id: 'demo_user',
                name: email.split('@')[0],
                email: email,
                joinDate: '2024-01-01'
            };
            
            appState.setUser(user);
            hideLoading();
            ModalManager.hideAll();
            showToast(`Welcome back, ${user.name}!`, 'success');
            
        } catch (error) {
            hideLoading();
            showToast('Login failed. Please try again.', 'error');
        }
    }

    static async handleSignup(name, email, password, confirmPassword) {
        if (password !== confirmPassword) {
            showToast('Passwords do not match', 'error');
            return;
        }

        if (password.length < 6) {
            showToast('Password must be at least 6 characters', 'error');
            return;
        }

        showLoading();
        
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            const user = {
                id: 'demo_user_' + Date.now(),
                name: name,
                email: email,
                joinDate: new Date().toISOString().split('T')[0]
            };
            
            appState.setUser(user);
            hideLoading();
            ModalManager.hideAll();
            showToast(`Welcome to Premium Car Rentals, ${user.name}!`, 'success');
            
        } catch (error) {
            hideLoading();
            showToast('Signup failed. Please try again.', 'error');
        }
    }

    static showProfile() {
        if (!appState.isAuthenticated) {
            this.showLogin();
            return;
        }

        const user = appState.currentUser;
        const profileDetails = document.getElementById('profile-details');
        
        profileDetails.innerHTML = `
            <div class="profile-field">
                <span class="profile-label">Name:</span>
                <span>${user.name}</span>
            </div>
            <div class="profile-field">
                <span class="profile-label">Email:</span>
                <span>${user.email}</span>
            </div>
            <div class="profile-field">
                <span class="profile-label">Member Since:</span>
                <span>${new Date(user.joinDate).toLocaleDateString()}</span>
            </div>
        `;

        this.renderBookingHistory();
        ModalManager.show('profile-modal');
    }

    static renderBookingHistory() {
        const container = document.getElementById('bookings-list');
        
        if (appState.bookings.length === 0) {
            container.innerHTML = `
                <div class="no-bookings" style="text-align: center; padding: 2rem; color: var(--color-text-secondary);">
                    <p>No bookings yet</p>
                    <button class="btn btn--primary" onclick="ModalManager.hide('profile-modal'); document.getElementById('cars').scrollIntoView({behavior: 'smooth'})">Browse Cars</button>
                </div>
            `;
            return;
        }

        container.innerHTML = appState.bookings.map(booking => `
            <div class="booking-item">
                <div class="booking-header">
                    <span class="booking-car">${booking.car.make} ${booking.car.model}</span>
                    <span class="booking-status status--${booking.status}">${booking.status}</span>
                </div>
                <div class="booking-dates">
                    📅 ${booking.dates.pickup} to ${booking.dates.return} • ${formatCurrency(booking.total)}
                </div>
            </div>
        `).join('');
    }

    static logout() {
        appState.logout();
        showToast('You have been logged out', 'info');
    }
}

// Navigation and UI Management
class UIManager {
    static initializeNavigation() {
        // Smooth scrolling for navigation links
        document.querySelectorAll('.navbar__link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    
                    // Close mobile menu if open
                    const menu = document.getElementById('navbar-menu');
                    menu.classList.remove('active');
                } else {
                    console.warn(`Target element not found: ${targetId}`);
                }
            });
        });

        // Mobile menu toggle
        const toggle = document.getElementById('navbar-toggle');
        const menu = document.getElementById('navbar-menu');
        
        if (toggle && menu) {
            toggle.addEventListener('click', () => {
                menu.classList.toggle('active');
            });
        }

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (navbar) {
                if (window.scrollY > 100) {
                    navbar.style.background = 'rgba(252, 252, 249, 0.95)';
                    navbar.style.backdropFilter = 'blur(10px)';
                } else {
                    navbar.style.background = 'var(--color-surface)';
                    navbar.style.backdropFilter = 'none';
                }
            }
        });
    }

    static initializeModals() {
        // Close modals when clicking overlay
        document.querySelectorAll('.modal__overlay').forEach(overlay => {
            overlay.addEventListener('click', () => {
                ModalManager.hideAll();
            });
        });

        // Close modals when clicking close button
        document.querySelectorAll('.modal__close').forEach(closeBtn => {
            closeBtn.addEventListener('click', () => {
                ModalManager.hideAll();
            });
        });

        // Escape key closes modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                ModalManager.hideAll();
            }
        });
    }

    static initializeFilters() {
        // Filter change handlers
        ['category-filter', 'transmission-filter', 'fuel-filter', 'search-filter'].forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.addEventListener('change', () => CarManager.filterCars());
                if (element.type === 'text') {
                    element.addEventListener('input', () => CarManager.filterCars());
                }
            }
        });

        // Clear filters button
        const clearBtn = document.getElementById('clear-filters');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                CarManager.clearFilters();
            });
        }
    }

    static initializeForms() {
        // Login form
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const email = document.getElementById('login-email').value.trim();
                const password = document.getElementById('login-password').value;
                
                if (!email || !password) {
                    showToast('Please fill in all fields', 'error');
                    return;
                }
                
                await AuthManager.handleLogin(email, password);
            });
        }

        // Signup form
        const signupForm = document.getElementById('signup-form');
        if (signupForm) {
            signupForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const name = document.getElementById('signup-name').value.trim();
                const email = document.getElementById('signup-email').value.trim();
                const password = document.getElementById('signup-password').value;
                const confirmPassword = document.getElementById('signup-confirm').value;
                
                if (!name || !email || !password || !confirmPassword) {
                    showToast('Please fill in all fields', 'error');
                    return;
                }
                
                await AuthManager.handleSignup(name, email, password, confirmPassword);
            });
        }

        // Date change handlers for booking
        const pickupDate = document.getElementById('pickup-date');
        const returnDate = document.getElementById('return-date');
        
        if (pickupDate && returnDate) {
            pickupDate.addEventListener('change', (e) => {
                returnDate.min = e.target.value;
                
                if (returnDate.value && returnDate.value <= e.target.value) {
                    returnDate.value = '';
                }
            });
        }
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initialize UI
    UIManager.initializeNavigation();
    UIManager.initializeModals();
    UIManager.initializeFilters();
    UIManager.initializeForms();

    // Render initial content
    CarManager.renderFeaturedCars();
    CarManager.renderCars();

    // Button event listeners with null checks
    const browseCarsBtn = document.getElementById('browse-cars-btn');
    if (browseCarsBtn) {
        browseCarsBtn.addEventListener('click', () => {
            document.getElementById('cars').scrollIntoView({ behavior: 'smooth' });
        });
    }

    const learnMoreBtn = document.getElementById('learn-more-btn');
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', () => {
            document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
        });
    }

    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            AuthManager.showLogin();
        });
    }

    const signupBtn = document.getElementById('signup-btn');
    if (signupBtn) {
        signupBtn.addEventListener('click', () => {
            AuthManager.showSignup();
        });
    }

    const profileBtn = document.getElementById('profile-btn');
    if (profileBtn) {
        profileBtn.addEventListener('click', () => {
            AuthManager.showProfile();
        });
    }

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            AuthManager.logout();
        });
    }

    const bookNowBtn = document.getElementById('book-now-btn');
    if (bookNowBtn) {
        bookNowBtn.addEventListener('click', () => {
            BookingManager.startBooking();
        });
    }

    const bookingNextBtn = document.getElementById('booking-next');
    if (bookingNextBtn) {
        bookingNextBtn.addEventListener('click', () => {
            BookingManager.nextStep();
        });
    }

    const bookingPrevBtn = document.getElementById('booking-prev');
    if (bookingPrevBtn) {
        bookingPrevBtn.addEventListener('click', () => {
            BookingManager.prevStep();
        });
    }

    const bookingCancelBtn = document.getElementById('booking-cancel');
    if (bookingCancelBtn) {
        bookingCancelBtn.addEventListener('click', () => {
            ModalManager.hideAll();
        });
    }

    // Modal close buttons with null checks
    const modalClose = document.getElementById('modal-close');
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            ModalManager.hide('car-modal');
        });
    }

    const modalCloseBtn = document.getElementById('modal-close-btn');
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', () => {
            ModalManager.hide('car-modal');
        });
    }

    const bookingClose = document.getElementById('booking-close');
    if (bookingClose) {
        bookingClose.addEventListener('click', () => {
            ModalManager.hide('booking-modal');
        });
    }

    const authClose = document.getElementById('auth-close');
    if (authClose) {
        authClose.addEventListener('click', () => {
            ModalManager.hide('auth-modal');
        });
    }

    const profileClose = document.getElementById('profile-close');
    if (profileClose) {
        profileClose.addEventListener('click', () => {
            ModalManager.hide('profile-modal');
        });
    }

    // Auth switch link (using event delegation)
    document.addEventListener('click', (e) => {
        if (e.target && e.target.id === 'auth-switch-link') {
            e.preventDefault();
            AuthManager.switchAuthMode();
        }
    });

    // Initialize app state UI
    appState.updateUI();

    // Show welcome message
    setTimeout(() => {
        showToast('Welcome to Premium Car Rentals! This is a demo application with simulated data.', 'info', 'Demo Mode');
    }, 1000);
});

// Export for debugging (optional)
if (typeof window !== 'undefined') {
    window.appState = appState;
    window.CarManager = CarManager;
    window.BookingManager = BookingManager;
    window.AuthManager = AuthManager;
}