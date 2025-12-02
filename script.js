document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initSmoothScrolling();
    initScrollSpy();
    initLanguageSelector();
    initVoiceReader();
    initVegetableCards();
    initMarketPrices();
    initToolCards();
    initWhatsAppWidget();
    initEmergencyAlert();
    initRegionCards();
    initOfflineMode();
    initWeatherData();
    
    // Sync desktop and mobile language selectors
    syncLanguageSelectors();
});

// Sync desktop and mobile language selectors
function syncLanguageSelectors() {
    const desktopSelect = document.getElementById('languageSelect');
    const mobileSelect = document.getElementById('mobileLanguage');
    
    if (desktopSelect && mobileSelect) {
        // Sync from desktop to mobile
        desktopSelect.addEventListener('change', function() {
            mobileSelect.value = this.value;
        });
        
        // Sync from mobile to desktop
        mobileSelect.addEventListener('change', function() {
            desktopSelect.value = this.value;
        });
        
        // Initial sync
        mobileSelect.value = desktopSelect.value;
    }
}

// Fixed Mobile Menu Functionality
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const mobileNavOverlay = document.getElementById('mobileNavOverlay');
    const closeMobileNav = document.getElementById('closeMobileNav');
    
    if (!mobileMenuBtn || !mobileNav) {
        console.error('Mobile menu elements not found');
        return;
    }
    
    // Open mobile menu
    mobileMenuBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        mobileNav.classList.add('active');
        mobileNavOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    // Close mobile menu
    function closeMenu() {
        mobileNav.classList.remove('active');
        mobileNavOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Close button
    if (closeMobileNav) {
        closeMobileNav.addEventListener('click', closeMenu);
    }
    
    // Close when clicking overlay
    if (mobileNavOverlay) {
        mobileNavOverlay.addEventListener('click', closeMenu);
    }
    
    // Close when clicking links
    const mobileLinks = document.querySelectorAll('.mobile-nav a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    
    // Handle ESC key to close menu
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
            closeMenu();
        }
    });
    
    // Prevent clicks inside mobile nav from closing
    mobileNav.addEventListener('click', function(e) {
        e.stopPropagation();
    });
    
    console.log('Mobile menu initialized successfully');
}

// Language Selector
function initLanguageSelector() {
    const languageSelect = document.getElementById('languageSelect');
    const mobileLanguageSelect = document.getElementById('mobileLanguage');
    
    if (languageSelect) {
        languageSelect.addEventListener('change', function() {
            const selectedLanguage = this.value;
            showToast(`Language changed to ${this.options[this.selectedIndex].text}`);
            
            // Update text based on language (simplified example)
            if (selectedLanguage !== 'en') {
                document.querySelector('.tagline').textContent = "Okulima N'okulaba, Okulya Bulungi, Okutunda Bwangu";
            } else {
                document.querySelector('.tagline').textContent = "Grow Smart, Eat Healthy, Sell Better";
            }
            
            // Sync with mobile selector
            if (mobileLanguageSelect) {
                mobileLanguageSelect.value = selectedLanguage;
            }
        });
    }
    
    if (mobileLanguageSelect) {
        mobileLanguageSelect.addEventListener('change', function() {
            const selectedLanguage = this.value;
            showToast(`Language changed to ${this.options[this.selectedIndex].text}`);
            
            // Sync with desktop selector
            if (languageSelect) {
                languageSelect.value = selectedLanguage;
            }
            
            // Update text based on language
            if (selectedLanguage !== 'en') {
                document.querySelector('.tagline').textContent = "Okulima N'okulaba, Okulya Bulungi, Okutunda Bwangu";
            } else {
                document.querySelector('.tagline').textContent = "Grow Smart, Eat Healthy, Sell Better";
            }
        });
    }
}

// Voice Reader
function initVoiceReader() {
    const voiceBtn = document.querySelector('.voice-reader-btn');
    
    if (voiceBtn && 'speechSynthesis' in window) {
        voiceBtn.addEventListener('click', function() {
            const speech = new SpeechSynthesisUtterance();
            speech.text = document.querySelector('main').innerText;
            speech.lang = 'en-UG';
            speech.rate = 0.9;
            
            if (speechSynthesis.speaking) {
                speechSynthesis.cancel();
                voiceBtn.innerHTML = '<i class="fas fa-volume-up"></i> Listen';
            } else {
                speechSynthesis.speak(speech);
                voiceBtn.innerHTML = '<i class="fas fa-stop"></i> Stop';
                
                speech.onend = function() {
                    voiceBtn.innerHTML = '<i class="fas fa-volume-up"></i> Listen';
                };
            }
        });
    } else if (voiceBtn) {
        voiceBtn.style.display = 'none';
    }
}

// Vegetable Cards Data
const vegetables = [
    {
        id: 1,
        name: "Nakati",
        scientific: "Solanum aethiopicum",
        description: "African eggplant, highly prized local variety",
        season: "All year",
        difficulty: "Easy",
        yield: "8-12 tons/acre",
        color: "#4CAF50",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEJ7ET2Lg4QDhDtFMw41M7FQUpx6SVVXjZMA&s"
    },
    {
        id: 2,
        name: "Dodo",
        scientific: "Amaranthus spp.",
        description: "Popular leafy green, grows easily",
        season: "Rainy season",
        difficulty: "Very Easy",
        yield: "4-6 tons/acre",
        color: "#2E7D32",
        image: "https://farmbizafrica.com/wp-content/uploads/2016/06/IMG-20160614-WA0001-768x461.jpg"
    },
    {
        id: 3,
        name: "Sukuma Wiki",
        scientific: "Brassica oleracea",
        description: "Kale, profitable and nutritious",
        season: "All year",
        difficulty: "Easy",
        yield: "10-15 tons/acre",
        color: "#388E3C",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1qVl_1AHWW2kPVjIXJsWm7qadelay7FoHBw&s"
    },
    {
        id: 4,
        name: "Tomatoes",
        scientific: "Solanum lycopersicum",
        description: "Very common in many dishes",
        season: "Dry season",
        difficulty: "Medium",
        yield: "15-25 tons/acre",
        color: "#F44336",
        image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 5,
        name: "Cabbage",
        scientific: "Brassica oleracea",
        description: "Widely grown and popular",
        season: "Cool season",
        difficulty: "Medium",
        yield: "20-30 tons/acre",
        color: "#4CAF50",
        image: "https://kirinyaga.go.ke/wp-content/uploads/2024/11/IMG-20241022-WA0136-scaled.jpg"
    }
];

// Initialize Vegetable Cards
function initVegetableCards() {
    const container = document.getElementById('featuredVegetables');
    
    if (!container) return;
    
    vegetables.forEach(veg => {
        const card = document.createElement('div');
        card.className = 'vegetable-card';
        card.innerHTML = `
            <div class="vegetable-image" style="background-image: url('${veg.image}')"></div>
            <div class="vegetable-content">
                <h3>${veg.name}</h3>
                <p>${veg.description}</p>
                <div class="vegetable-tags">
                    <span class="vegetable-tag">${veg.season}</span>
                    <span class="vegetable-tag">${veg.difficulty}</span>
                    <span class="vegetable-tag">${veg.yield}</span>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => {
            openVegetableGuide(veg.id);
        });
        
        container.appendChild(card);
    });
}

// Market Prices Data
const marketPrices = [
    { vegetable: "Nakati", owino: "2,500", kalerwe: "2,300", gulu: "2,800", trend: "up" },
    { vegetable: "Dodo", owino: "1,500", kalerwe: "1,400", gulu: "1,800", trend: "stable" },
    { vegetable: "Sukuma Wiki", owino: "1,200", kalerwe: "1,100", gulu: "1,500", trend: "down" },
    { vegetable: "Tomatoes", owino: "3,000", kalerwe: "2,800", gulu: "3,500", trend: "up" },
    { vegetable: "Cabbage", owino: "2,000", kalerwe: "1,900", gulu: "2,300", trend: "stable" },
    { vegetable: "Carrots", owino: "2,200", kalerwe: "2,100", gulu: "2,500", trend: "up" },
    { vegetable: "Onions", owino: "2,800", kalerwe: "2,600", gulu: "3,000", trend: "stable" }
];

// Initialize Market Prices
function initMarketPrices() {
    const tbody = document.getElementById('marketPrices');
    
    if (!tbody) return;
    
    marketPrices.forEach(item => {
        const row = document.createElement('tr');
        const trendIcon = item.trend === 'up' ? '↗' : item.trend === 'down' ? '↘' : '→';
        const trendClass = item.trend === 'up' ? 'trend-up' : item.trend === 'down' ? 'trend-down' : '';
        
        row.innerHTML = `
            <td><strong>${item.vegetable}</strong></td>
            <td>${item.owino} UGX/kg</td>
            <td>${item.kalerwe} UGX/kg</td>
            <td>${item.gulu} UGX/kg</td>
            <td class="${trendClass}">${trendIcon}</td>
        `;
        
        tbody.appendChild(row);
    });
}

// Tool Cards Functionality
function initToolCards() {
    const toolCards = document.querySelectorAll('.tool-card');
    const modal = document.getElementById('toolModal');
    const modalContent = document.getElementById('modalContent');
    const closeModal = document.querySelector('.close-modal');
    
    toolCards.forEach(card => {
        card.addEventListener('click', function() {
            const tool = this.dataset.tool;
            openToolModal(tool);
        });
    });
    
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

function openToolModal(tool) {
    const modal = document.getElementById('toolModal');
    const modalContent = document.getElementById('modalContent');
    
    let content = '';
    
    switch(tool) {
        case 'calendar':
            content = `
                <h2>Planting Calendar Generator</h2>
                <p>Select your region and vegetable to get optimal planting dates:</p>
                <div class="tool-form">
                    <select id="regionSelect">
                        <option value="central">Central Region</option>
                        <option value="eastern">Eastern Region</option>
                        <option value="northern">Northern Region</option>
                        <option value="western">Western Region</option>
                    </select>
                    <select id="vegetableSelect">
                        <option value="nakati">Nakati</option>
                        <option value="dodo">Dodo</option>
                        <option value="sukuma">Sukuma Wiki</option>
                        <option value="tomato">Tomatoes</option>
                        <option value="cabbage">Cabbage</option>
                    </select>
                    <button id="generateCalendar" class="btn-primary">Generate Calendar</button>
                </div>
                <div id="calendarResult" style="margin-top: 20px;"></div>
            `;
            break;
            
        case 'pest':
            content = `
                <h2>Pest Diagnosis Tool</h2>
                <p>Upload a photo of affected plant or select symptoms:</p>
                <div class="upload-area">
                    <input type="file" id="pestPhoto" accept="image/*" capture="environment">
                    <p>or</p>
                    <select id="symptoms">
                        <option value="">Select symptoms...</option>
                        <option value="holes">Holes in leaves</option>
                        <option value="yellow">Yellowing leaves</option>
                        <option value="spots">Spots on leaves</option>
                        <option value="wilting">Wilting plants</option>
                    </select>
                    <button id="diagnosePest" class="btn-primary">Diagnose</button>
                </div>
            `;
            break;
            
        case 'calculator':
            content = `
                <h2>Profit Calculator</h2>
                <div class="calculator">
                    <div class="input-group">
                        <label>Vegetable:</label>
                        <select id="calcVegetable">
                            ${vegetables.map(v => `<option value="${v.name}">${v.name}</option>`).join('')}
                        </select>
                    </div>
                    <div class="input-group">
                        <label>Farm Size (acres):</label>
                        <input type="number" id="farmSize" value="1" min="0.1" step="0.1">
                    </div>
                    <div class="input-group">
                        <label>Expected Yield (tons/acre):</label>
                        <input type="number" id="expectedYield" value="10">
                    </div>
                    <button id="calculateProfit" class="btn-primary">Calculate</button>
                    <div id="profitResult" class="result-box"></div>
                </div>
            `;
            break;
            
        case 'spacing':
            content = `
                <h2>Spacing Calculator</h2>
                <p>Get optimal plant spacing for maximum yield:</p>
                <div class="calculator">
                    <div class="input-group">
                        <label>Vegetable:</label>
                        <select id="spacingVegetable">
                            ${vegetables.map(v => `<option value="${v.name}">${v.name}</option>`).join('')}
                        </select>
                    </div>
                    <div class="input-group">
                        <label>Area Length (m):</label>
                        <input type="number" id="areaLength" value="10">
                    </div>
                    <div class="input-group">
                        <label>Area Width (m):</label>
                        <input type="number" id="areaWidth" value="10">
                    </div>
                    <button id="calculateSpacing" class="btn-primary">Calculate</button>
                    <div id="spacingResult" class="result-box"></div>
                </div>
            `;
            break;
    }
    
    modalContent.innerHTML = content;
    modal.classList.add('active');
    
    // Add event listeners for dynamic content
    setTimeout(() => {
        if (tool === 'calculator') {
            document.getElementById('calculateProfit').addEventListener('click', calculateProfit);
        }
        if (tool === 'spacing') {
            document.getElementById('calculateSpacing').addEventListener('click', calculateSpacing);
        }
        if (tool === 'calendar') {
            document.getElementById('generateCalendar').addEventListener('click', generateCalendar);
        }
    }, 100);
}

// WhatsApp Widget
function initWhatsAppWidget() {
    const toggleBtn = document.getElementById('whatsappToggle');
    const widget = document.querySelector('.whatsapp-widget');
    const minimizeBtn = document.querySelector('.minimize-chat');
    const quickQuestions = document.querySelectorAll('.quick-question');
    
    if (toggleBtn && widget) {
        toggleBtn.addEventListener('click', () => {
            widget.classList.toggle('active');
        });
    }
    
    if (minimizeBtn) {
        minimizeBtn.addEventListener('click', () => {
            widget.classList.remove('active');
        });
    }
    
    quickQuestions.forEach(btn => {
        btn.addEventListener('click', function() {
            const question = this.dataset.question;
            sendWhatsAppMessage(question);
        });
    });
}

function sendWhatsAppMessage(message) {
    // In production, this would connect to WhatsApp API
    const chatBody = document.querySelector('.whatsapp-body');
    const userMessage = document.createElement('div');
    userMessage.className = 'chat-message';
    userMessage.textContent = message;
    userMessage.style.alignSelf = 'flex-end';
    userMessage.style.background = '#DCF8C6';
    chatBody.appendChild(userMessage);
    
    // Simulate bot response
    setTimeout(() => {
        const botResponse = document.createElement('div');
        botResponse.className = 'chat-message bot';
        botResponse.textContent = getBotResponse(message);
        chatBody.appendChild(botResponse);
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 1000);
}

function getBotResponse(question) {
    const responses = {
        'Pest problem': 'For pest issues, try neem oil solution or chili-garlic spray. Upload a photo for specific diagnosis.',
        'Market prices': 'Check the market prices section for latest prices from major markets in Uganda.',
        'Weather forecast': 'Current weather: Kampala 27°C, partly cloudy. Good planting conditions this week.'
    };
    
    return responses[question] || 'Thank you for your message. Our support team will respond shortly.';
}

// Emergency Alert
function initEmergencyAlert() {
    const alert = document.getElementById('emergencyAlert');
    const closeBtn = document.querySelector('.close-alert');
    
    if (alert && closeBtn) {
        closeBtn.addEventListener('click', () => {
            alert.style.display = 'none';
        });
        
        // Show alert for 30 seconds then auto-hide
        setTimeout(() => {
            alert.style.display = 'none';
        }, 30000);
    }
}

// Region Cards
function initRegionCards() {
    const regionCards = document.querySelectorAll('.region-card');
    
    regionCards.forEach(card => {
        card.addEventListener('click', function() {
            const region = this.dataset.region;
            openRegionGuide(region);
        });
    });
}

function openRegionGuide(region) {
    const regionNames = {
        central: 'Central Region',
        eastern: 'Eastern Region',
        northern: 'Northern Region',
        western: 'Western Region'
    };
    
    const modal = document.getElementById('toolModal');
    const modalContent = document.getElementById('modalContent');
    
    modalContent.innerHTML = `
        <h2>${regionNames[region]} Farming Guide</h2>
        <div class="region-info">
            <h3>Best Vegetables:</h3>
            <ul>
                ${getRegionVegetables(region).map(v => `<li>${v}</li>`).join('')}
            </ul>
            
            <h3>Rainfall Pattern:</h3>
            <p>${getRainfallPattern(region)}</p>
            
            <h3>Best Planting Seasons:</h3>
            <p>${getPlantingSeason(region)}</p>
            
            <h3>Common Pests:</h3>
            <p>${getCommonPests(region)}</p>
            
            <button class="btn-primary" onclick="downloadRegionGuide('${region}')">
                <i class="fas fa-download"></i> Download Full Guide
            </button>
        </div>
    `;
    
    modal.classList.add('active');
}

function getRegionVegetables(region) {
    const vegetablesByRegion = {
        central: ['Tomatoes', 'Cabbage', 'Nakati', 'Spinach'],
        eastern: ['Sukuma Wiki', 'Dodo', 'Onions', 'Carrots'],
        northern: ['Okra', 'Malakwang', 'Carrots', 'Cowpeas'],
        western: ['Spinach', 'Cabbage', 'Tomatoes', 'Beans']
    };
    return vegetablesByRegion[region] || [];
}

function getRainfallPattern(region) {
    const patterns = {
        central: 'Bimodal: March-May and September-November',
        eastern: 'Bimodal: April-June and October-December',
        northern: 'Unimodal: April-October',
        western: 'Bimodal: March-May and August-November'
    };
    return patterns[region] || '';
}

function getPlantingSeason(region) {
    const seasons = {
        central: 'First season: March-April, Second season: September-October',
        eastern: 'First season: April-May, Second season: October-November',
        northern: 'Main season: April-June',
        western: 'First season: March-April, Second season: August-September'
    };
    return seasons[region] || '';
}

function getCommonPests(region) {
    const pests = {
        central: 'Aphids, Whiteflies, Tomato Hornworms',
        eastern: 'Cutworms, Diamondback Moth, Leaf Miners',
        northern: 'Armyworms, Grasshoppers, Stem Borers',
        western: 'Aphids, Red Spider Mites, Nematodes'
    };
    return pests[region] || '';
}

// Offline Mode
function initOfflineMode() {
    const offlineBtn = document.querySelector('.btn-offline');
    
    if (offlineBtn && 'serviceWorker' in navigator) {
        offlineBtn.addEventListener('click', () => {
            if (navigator.serviceWorker.controller) {
                // Already installed
                showToast('Offline mode is active');
            } else {
                // Register service worker
                navigator.serviceWorker.register('/sw.js')
                    .then(() => showToast('Offline mode enabled'))
                    .catch(err => showToast('Could not enable offline mode'));
            }
        });
    } else if (offlineBtn) {
        offlineBtn.style.display = 'none';
    }
}

// Weather Data
function initWeatherData() {
    // Simulated weather data
    const weatherData = {
        kampala: { temp: 27, condition: 'Partly Cloudy', rainfall: 15 },
        gulu: { temp: 29, condition: 'Sunny', rainfall: 5 },
        mbarara: { temp: 26, condition: 'Cloudy', rainfall: 10 },
        jinja: { temp: 28, condition: 'Partly Cloudy', rainfall: 8 },
        arua: { temp: 31, condition: 'Sunny', rainfall: 2 }
    };
    
    // Update weather every hour
    setInterval(() => {
        // In production, fetch from API
        console.log('Weather updated');
    }, 3600000);
}

// Utility Functions
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary-green);
        color: white;
        padding: 15px 20px;
        border-radius: var(--border-radius);
        z-index: 4000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function calculateProfit() {
    const vegetable = document.getElementById('calcVegetable').value;
    const size = parseFloat(document.getElementById('farmSize').value);
    const yieldPerAcre = parseFloat(document.getElementById('expectedYield').value);
    
    // Simplified calculation
    const totalYield = size * yieldPerAcre;
    const revenue = totalYield * 2500000; // Average 2.5M UGX per ton
    const costs = size * 1500000; // Average 1.5M UGX per acre
    const profit = revenue - costs;
    
    const resultDiv = document.getElementById('profitResult');
    resultDiv.innerHTML = `
        <h3>Profit Estimate</h3>
        <p>Total Yield: ${totalYield.toFixed(1)} tons</p>
        <p>Total Revenue: ${formatCurrency(revenue)} UGX</p>
        <p>Total Costs: ${formatCurrency(costs)} UGX</p>
        <p><strong>Estimated Profit: ${formatCurrency(profit)} UGX</strong></p>
    `;
}

function calculateSpacing() {
    const vegetable = document.getElementById('spacingVegetable').value;
    const length = parseFloat(document.getElementById('areaLength').value);
    const width = parseFloat(document.getElementById('areaWidth').value);
    
    const area = length * width;
    
    // Different spacing for different vegetables
    const spacingData = {
        'Nakati': { betweenPlants: 0.6, betweenRows: 0.8 },
        'Dodo': { betweenPlants: 0.3, betweenRows: 0.5 },
        'Sukuma Wiki': { betweenPlants: 0.4, betweenRows: 0.6 },
        'Tomatoes': { betweenPlants: 0.5, betweenRows: 0.9 },
        'Cabbage': { betweenPlants: 0.6, betweenRows: 0.7 }
    };
    
    const spacing = spacingData[vegetable] || { betweenPlants: 0.5, betweenRows: 0.7 };
    const plantsPerRow = Math.floor(length / spacing.betweenPlants);
    const rows = Math.floor(width / spacing.betweenRows);
    const totalPlants = plantsPerRow * rows;
    
    const resultDiv = document.getElementById('spacingResult');
    resultDiv.innerHTML = `
        <h3>Spacing Guide for ${vegetable}</h3>
        <p>Area: ${area.toFixed(1)} m²</p>
        <p>Spacing: ${spacing.betweenPlants}m between plants, ${spacing.betweenRows}m between rows</p>
        <p>Plants per row: ${plantsPerRow}</p>
        <p>Number of rows: ${rows}</p>
        <p><strong>Total plants: ${totalPlants}</strong></p>
    `;
}

function generateCalendar() {
    const region = document.getElementById('regionSelect').value;
    const vegetable = document.getElementById('vegetableSelect').value;
    
    const resultDiv = document.getElementById('calendarResult');
    resultDiv.innerHTML = `
        <h3>Planting Calendar for ${vegetable} in ${region}</h3>
        <p><strong>Best planting months:</strong> March, April, September, October</p>
        <p><strong>Land preparation:</strong> 2 weeks before planting</p>
        <p><strong>Fertilizer application:</strong> At planting and 4 weeks after</p>
        <p><strong>Expected harvest:</strong> 60-80 days after planting</p>
        <button class="btn-secondary" onclick="downloadCalendar()">
            <i class="fas fa-print"></i> Print Calendar
        </button>
    `;
}

function formatCurrency(amount) {
    return amount.toLocaleString('en-UG');
}

function openVegetableGuide(id) {
    const vegetable = vegetables.find(v => v.id === id);
    if (!vegetable) return;
    
    const modal = document.getElementById('toolModal');
    const modalContent = document.getElementById('modalContent');
    
    modalContent.innerHTML = `
        <h2>${vegetable.name} Growing Guide</h2>
        <div class="vegetable-guide">
            <div class="guide-section">
                <h3><i class="fas fa-flask"></i> Scientific Name</h3>
                <p>${vegetable.scientific}</p>
            </div>
            <div class="guide-section">
                <h3><i class="fas fa-calendar-alt"></i> Best Planting Season</h3>
                <p>${vegetable.season}</p>
            </div>
            <div class="guide-section">
                <h3><i class="fas fa-mountain"></i> Soil Requirements</h3>
                <p>Well-drained loamy soil, pH 6.0-6.8</p>
            </div>
            <div class="guide-section">
                <h3><i class="fas fa-tint"></i> Watering Schedule</h3>
                <p>Regular watering, 2-3 times per week in dry season</p>
            </div>
            <div class="guide-section">
                <h3><i class="fas fa-bug"></i> Common Pests</h3>
                <p>Aphids, Whiteflies, Caterpillars</p>
            </div>
            <div class="actions">
                <button class="btn-primary" onclick="downloadGuide(${id})">
                    <i class="fas fa-download"></i> Download PDF Guide
                </button>
                <button class="btn-secondary">
                    <i class="fas fa-play-circle"></i> Watch Video
                </button>
                <button class="btn-secondary">
                    <i class="fas fa-volume-up"></i> Listen Guide
                </button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

function downloadGuide(id) {
    showToast('Downloading guide...');
    // In production, this would download a PDF
}

function downloadRegionGuide(region) {
    showToast(`Downloading ${region} region guide...`);
}

function downloadCalendar() {
    showToast('Printing calendar...');
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .tool-form, .upload-area, .calculator {
        margin: 20px 0;
    }
    
    .input-group {
        margin-bottom: 15px;
    }
    
    .input-group label {
        display: block;
        margin-bottom: 5px;
        font-weight: 500;
    }
    
    .input-group select, .input-group input {
        width: 100%;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: var(--border-radius);
    }
    
    .result-box {
        background: #F5F5F5;
        padding: 20px;
        border-radius: var(--border-radius);
        margin-top: 20px;
    }
    
    .vegetable-guide .guide-section {
        margin-bottom: 20px;
        padding-bottom: 20px;
        border-bottom: 1px solid #eee;
    }
    
    .vegetable-guide .guide-section h3 {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 10px;
        color: var(--primary-dark);
    }
    
    .vegetable-guide .actions {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
        margin-top: 30px;
    }
    
    .toast {
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary-green);
        color: white;
        padding: 15px 20px;
        border-radius: var(--border-radius);
        z-index: 4000;
        animation: slideIn 0.3s ease;
    }
`;
document.head.appendChild(style);

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or JavaScript links
            if (href === '#' || href.startsWith('javascript:')) return;
            
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Calculate header height for offset
                const headerHeight = document.querySelector('.main-header').offsetHeight;
                
                window.scrollTo({
                    top: targetElement.offsetTop - headerHeight - 20,
                    behavior: 'smooth'
                });
                
                // Update active nav item
                updateActiveNavItem(href);
            }
        });
    });
}

// Update active navigation item
function updateActiveNavItem(href) {
    // Remove active class from all nav items
    document.querySelectorAll('.main-nav a, .mobile-nav a').forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to current link
    const currentLink = document.querySelector(`.main-nav a[href="${href}"], .mobile-nav a[href="${href}"]`);
    if (currentLink) {
        currentLink.classList.add('active');
    }
}

// Update active nav on scroll
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.main-nav a, .mobile-nav a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const headerHeight = document.querySelector('.main-header').offsetHeight;
            
            if (scrollY >= (sectionTop - headerHeight - 100)) {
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
}