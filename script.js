// Enhanced Storyverse JavaScript with Rich Episode Content and Cinematic Interactions
// Version 3.0 - Epic Interactive Adventure Game with Dramatic Storytelling

'use strict';

// Enhanced App Configuration
const CONFIG = {
    VERSION: '3.0.0',
    AUTO_SAVE_INTERVAL: 30000,
    PARTICLE_COUNT: {
        desktop: 35,
        mobile: 15
    },
    ANIMATION_DURATION: {
        fast: 200,
        normal: 400,
        slow: 600,
        epic: 1000,
        loading: 3000
    },
    NOTIFICATION_DURATION: {
        short: 2500,
        normal: 5000,
        long: 10000
    },
    TYPING_SPEED: 50,
    SCENE_TRANSITION: 800
};

// Enhanced App State Management
const AppState = {
    currentPlayer: null,
    currentStory: null,
    currentEpisode: 0,
    currentScene: 0,
    currentDecision: 0,
    progress: 0,
    theme: 'dark',
    intensity: 'moderate',
    isLoading: false,
    gameData: {},
    achievements: [],
    playTime: 0,
    choices: [],
    inventory: [],
    relationships: {},
    karma: 0,
    reputation: 'Unknown'
};

// Rich Story Data with Multiple Scenes and Branching Narratives
const STORIES = {
    fantasy: {
        id: 'fantasy',
        title: "Chronicles of Aethermoor",
        tagline: "Where ancient magic shapes destiny",
        description: "Enter the mystical realm of Aethermoor, where forgotten spells slumber in crystal caves and dragons guard secrets older than time. Your magical awakening will determine whether light or shadow claims this enchanted world.",
        episodes: 10,
        unlocked: true,
        progress: 0,
        difficulty: 'Epic',
        estimatedTime: '45-60 minutes per episode',
        themes: ['Magic', 'Adventure', 'Destiny', 'Ancient Powers'],
        scenes: [
            {
                id: 'awakening_chamber',
                title: 'The Crystal Awakening',
                mood: 'mystical',
                text: `The ancient crystal chamber pulses with ethereal light as you slowly regain consciousness. Runes carved into the obsidian walls glow with an otherworldly blue radiance, and the air itself seems to hum with raw magical energy.
                
                Your hands tingle with unfamiliar power—sparks of silver light dance between your fingers. A voice, ancient and wise, echoes from the depths of your mind: "The Awakening has begun, young mage. But beware—great power demands greater wisdom."
                
                Before you lie three paths, each marked by a different magical sigil glowing in the stone floor. The left bears the symbol of the Storm—power through fury. The center shows the Tree of Life—balance and growth. The right displays the Void—knowledge through sacrifice.`,
                atmosphere: 'The chamber trembles slightly, as if the very foundations of reality are shifting around you.',
                choices: [
                    { 
                        id: 'path_storm', 
                        text: '⚡ Embrace the Storm Path - Channel raw elemental fury', 
                        consequence: 'storm_awakening',
                        difficulty: 'Dangerous',
                        karma: -1,
                        preview: 'Lightning crackles around your form as you choose power over prudence...'
                    },
                    { 
                        id: 'path_balance', 
                        text: '🌳 Walk the Path of Balance - Seek harmony between all forces', 
                        consequence: 'balanced_awakening',
                        difficulty: 'Moderate',
                        karma: 1,
                        preview: 'Nature itself seems to welcome your measured approach...'
                    },
                    { 
                        id: 'path_void', 
                        text: '🌌 Enter the Void Path - Sacrifice for ultimate knowledge', 
                        consequence: 'void_awakening',
                        difficulty: 'Extreme',
                        karma: 0,
                        preview: 'The darkness whispers secrets that mortal minds were never meant to know...'
                    }
                ]
            }
        ],
        episodes_content: [
            {
                episode: 1,
                title: 'The Shattered Seal',
                synopsis: 'Your magical awakening tears open an ancient seal, releasing both wonders and terrors into the world.',
                scenes: 3,
                choices: 9,
                consequences: 'Your early decisions shape your magical abilities and reputation among the mystical beings of Aethermoor.',
                unlockable_paths: ['Arcane Scholar', 'Battle Mage', 'Nature Keeper'],
                achievements: ['First Spell', 'Magical Awakening', 'Seal Breaker']
            }
        ]
    },
    'sci-fi': {
        id: 'sci-fi',
        title: "Nexus Protocol",
        tagline: "When reality itself becomes programmable",
        description: "In the year 2387, humanity has learned to hack reality itself through quantum computing. As a Nexus Operator, you can rewrite the laws of physics—but every change creates ripples across the multiverse.",
        episodes: 10,
        unlocked: true,
        progress: 0,
        difficulty: 'Legendary',
        estimatedTime: '50-70 minutes per episode',
        themes: ['Quantum Reality', 'AI Consciousness', 'Multiverse', 'Technology'],
        scenes: [
            {
                id: 'nexus_station',
                title: 'Quantum Breach Alert',
                mood: 'urgent',
                text: `Klaxons wail through Nexus Station Omega as reality distortions ripple across your neural interface. The quantum fabric of space-time is unraveling, and cascading failures are spreading through seventeen different dimensional layers.
                
                Your Nexus implant burns with warning signals—someone or something is attempting to rewrite the fundamental constants of physics. Through the station's transparent aluminum walls, you watch stars blink out of existence only to reappear in impossible configurations.
                
                Commander Zara's holographic projection materializes before you, her usually composed features etched with concern: "Operator, we have minutes before the cascade reaches the Prime Reality Layer. The Nexus Council has authorized emergency protocols—you have full quantum access."`,
                atmosphere: 'Emergency lighting bathes everything in crimson as gravity fluctuates unpredictably.',
                choices: [
                    { 
                        id: 'trace_source', 
                        text: '🔍 Trace the quantum signature - Hunt down the source', 
                        consequence: 'investigation_path',
                        difficulty: 'Complex',
                        karma: 0,
                        preview: 'Your neural interface begins mapping the reality distortions...'
                    },
                    { 
                        id: 'stabilize_immediate', 
                        text: '🛡️ Immediate stabilization - Save lives first', 
                        consequence: 'rescue_path',
                        difficulty: 'Heroic',
                        karma: 2,
                        preview: 'You focus on protecting the civilians aboard the station...'
                    },
                    { 
                        id: 'exploit_breach', 
                        text: '⚡ Exploit the breach - Use the chaos to gain power', 
                        consequence: 'power_path',
                        difficulty: 'Ruthless',
                        karma: -2,
                        preview: 'The quantum instabilities could be turned to your advantage...'
                    }
                ]
            }
        ]
    },
    horror: {
        id: 'horror',
        title: "The Blackwood Inheritance",
        tagline: "Some legacies are better left buried",
        description: "You've inherited the cursed Blackwood Estate, where thirteen generations of your family have met mysterious ends. The house holds secrets that blur the line between nightmare and reality.",
        episodes: 10,
        unlocked: true,
        progress: 0,
        difficulty: 'Nightmare',
        estimatedTime: '40-55 minutes per episode',
        themes: ['Psychological Horror', 'Family Secrets', 'Supernatural', 'Gothic Mystery'],
        scenes: [
            {
                id: 'mansion_entrance',
                title: 'Welcome to Blackwood Manor',
                mood: 'ominous',
                text: `The rusted iron gates of Blackwood Manor creak open at your approach, as if the estate itself recognizes your bloodline. Ancient oaks twist their gnarled branches overhead, their shadows dancing like specters in the dying light.
                
                The mansion looms before you—three stories of Gothic architecture that seem to defy conventional geometry. Windows stare down like hollow eyes, and you swear you see curtains moving in rooms that should be empty.
                
                Your great-aunt's letter crinkles in your trembling hand: "The Blackwood curse has claimed us all, dear child. But perhaps... perhaps you might be different. The house has been waiting for you. It's always been waiting."
                
                As you step onto the wraparound porch, the floorboards groan under your weight, and somewhere deep within the house, a door slams shut.`,
                atmosphere: 'A cold wind carries the scent of decay and something else... something that might once have been roses.',
                choices: [
                    { 
                        id: 'front_door_direct', 
                        text: '🚪 Enter through the main door - Face the house directly', 
                        consequence: 'confrontational_entry',
                        difficulty: 'Terrifying',
                        karma: 0,
                        preview: 'The brass doorknob turns ice-cold under your touch...'
                    },
                    { 
                        id: 'search_perimeter', 
                        text: '🔍 Circle the mansion first - Gather information', 
                        consequence: 'cautious_exploration',
                        difficulty: 'Unnerving',
                        karma: 1,
                        preview: 'Perhaps understanding the estate\'s layout might provide some advantage...'
                    },
                    { 
                        id: 'leave_immediately', 
                        text: '🏃 Turn back now - Some inheritances aren\'t worth claiming', 
                        consequence: 'retreat_attempt',
                        difficulty: 'Futile',
                        karma: -1,
                        preview: 'The gates behind you seem to be closing of their own accord...'
                    }
                ]
            }
        ]
    },
    romance: {
        id: 'romance',
        title: "Hearts Across Time",
        tagline: "Love that transcends lifetimes",
        description: "A mysterious antique locket allows you to experience love stories across different eras. But each romance comes with its own challenges, and your choices in the past may alter your present.",
        episodes: 10,
        unlocked: true,
        progress: 0,
        difficulty: 'Passionate',
        estimatedTime: '35-50 minutes per episode',
        themes: ['Time Travel', 'Destiny', 'Soul Mates', 'Historical Romance'],
        scenes: [
            {
                id: 'antique_shop',
                title: 'The Locket of Endless Hearts',
                mood: 'romantic',
                text: `The dusty antique shop seems to shimmer around you as your fingers close around the ornate silver locket. The moment you touch it, visions flash through your mind—lovers meeting across centuries, hearts breaking and mending through the ages.
                
                The elderly shopkeeper's eyes twinkle with knowing mischief: "Ah, that piece has quite the history. They say it belonged to Arabella Sinclair, the famous Victorian poet. Legend claims it allows one to experience the greatest love stories of all time... but be warned, dear customer."
                
                The locket grows warm in your palm, and suddenly you can feel the presence of souls who have loved deeply, lost greatly, and found each other again across the barriers of time itself.
                
                "Love is not merely an emotion," the shopkeeper continues, "it's a force that can reshape destiny. But every heart that opens risks being broken."`,
                atmosphere: 'Rose petals seem to materialize in the air around you, carrying whispers of ancient promises.',
                choices: [
                    { 
                        id: 'victorian_era', 
                        text: '🎩 Experience Victorian London - A forbidden love between classes', 
                        consequence: 'victorian_romance',
                        difficulty: 'Passionate',
                        karma: 0,
                        preview: 'The gaslit streets of London call to your heart...'
                    },
                    { 
                        id: 'renaissance_italy', 
                        text: '🎭 Journey to Renaissance Italy - Art, passion, and political intrigue', 
                        consequence: 'renaissance_romance',
                        difficulty: 'Artistic',
                        karma: 1,
                        preview: 'Florence awakens with the scent of paint and possibility...'
                    },
                    { 
                        id: 'future_colony', 
                        text: '🚀 Visit a future Mars colony - Love beyond the stars', 
                        consequence: 'futuristic_romance',
                        difficulty: 'Cosmic',
                        karma: 0,
                        preview: 'The red horizon of Mars beckons with promise of love among the stars...'
                    }
                ]
            }
        ]
    }
};

// Enhanced Utility Functions
const Utils = {
    generateId: () => Date.now().toString(36) + Math.random().toString(36).substr(2),
    
    formatTime: (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        if (hours > 0) return `${hours}h ${minutes}m`;
        return `${minutes}m`;
    },
    
    sanitizeHTML: (str) => {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    },
    
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    isMobile: () => window.innerWidth <= 768,
    randomChoice: (arr) => arr[Math.floor(Math.random() * arr.length)],
    
    typeWriter: (element, text, speed = CONFIG.TYPING_SPEED) => {
        return new Promise((resolve) => {
            let i = 0;
            element.innerHTML = '';
            const timer = setInterval(() => {
                if (i < text.length) {
                    element.innerHTML += text.charAt(i);
                    i++;
                } else {
                    clearInterval(timer);
                    resolve();
                }
            }, speed);
        });
    },
    
    createCinematicEffect: (type) => {
        const effect = document.createElement('div');
        effect.className = `cinematic-effect ${type}`;
        document.body.appendChild(effect);
        setTimeout(() => effect.remove(), 3000);
        return effect;
    }
};

// Initialize app after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

// Enhanced App Initialization
async function initializeApp() {
    try {
        console.log(`🎮 Initializing Epic Storyverse ${CONFIG.VERSION}...`);
        
        setupCinematicLoadingScreen();
        
        await Promise.all([
            setupEnhancedParticles(),
            setupCinematicThemeSystem(),
            setupDramaticScrollEffects(),
            setupEpicRippleEffects(),
            setupAdvancedKeyboardNavigation(),
            setupCinematicModalSystem(),
            setupDramaticNotificationSystem(),
            initializeRichStoryEngine(),
            loadEnhancedSavedData(),
            setupAtmosphericEffects()
        ]);
        
        setTimeout(async () => {
            await hideCinematicLoadingScreen();
            triggerEpicEntranceAnimations();
            renderEnhancedHome();
            showEpicWelcomeMessage();
            startAutoSave();
            initializeAchievementSystem();
        }, CONFIG.ANIMATION_DURATION.loading);
        
        console.log('🌟 Epic Storyverse initialized successfully!');
        
    } catch (error) {
        console.error('⚠️ Epic initialization failed:', error);
        showEpicErrorMessage('Failed to initialize the realm. Please refresh and try again.');
    }
}

// Cinematic Loading Screen
function setupCinematicLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    const words = document.querySelectorAll('.loading-word');
    const particles = document.querySelectorAll('.loading-particles .particle');
    
    words.forEach((word, index) => {
        word.style.opacity = '0';
        word.style.transform = 'translateY(30px) scale(0.8)';
        setTimeout(() => {
            word.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            word.style.opacity = '1';
            word.style.transform = 'translateY(0) scale(1)';
        }, index * 300);
    });
    
    particles.forEach((particle, index) => {
        setTimeout(() => {
            particle.style.animation = `floatUp 4s ease-in-out infinite ${index * 0.5}s`;
        }, index * 200);
    });
    
    // Animate segments
    const segments = document.querySelectorAll('.segment');
    segments.forEach((segment, index) => {
        setTimeout(() => {
            segment.classList.add('active');
        }, index * 400);
    });
}

function hideCinematicLoadingScreen() {
    return new Promise((resolve) => {
        const loadingScreen = document.getElementById('loading-screen');
        const appContainer = document.getElementById('app-container');
        
        // Create dramatic fade effect
        loadingScreen.style.transition = 'all 1s ease-out';
        loadingScreen.style.opacity = '0';
        loadingScreen.style.transform = 'scale(1.1)';
        
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            appContainer.style.opacity = '1';
            appContainer.style.transform = 'scale(1)';
            resolve();
        }, 1000);
    });
}

// Enhanced Particle System
async function setupEnhancedParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const layers = particlesContainer.querySelectorAll('.particle-layer');
    let particleCount = 0;
    const maxParticles = Utils.isMobile() ? CONFIG.PARTICLE_COUNT.mobile : CONFIG.PARTICLE_COUNT.desktop;
    
    function createEnhancedParticle(layerIndex) {
        if (particleCount >= maxParticles) return;
        
        const particle = document.createElement('div');
        particle.className = 'enhanced-particle';
        
        // Enhanced properties based on layer
        const layerConfigs = [
            { size: [2, 4], speed: [15, 25], opacity: [0.3, 0.6], color: 'var(--brand)' },
            { size: [3, 6], speed: [20, 35], opacity: [0.2, 0.5], color: 'var(--accent)' },
            { size: [4, 8], speed: [25, 40], opacity: [0.1, 0.4], color: 'var(--mystical)' }
        ];
        
        const config = layerConfigs[layerIndex];
        const size = config.size[0] + Math.random() * (config.size[1] - config.size[0]);
        const speed = config.speed[0] + Math.random() * (config.speed[1] - config.speed[0]);
        const opacity = config.opacity[0] + Math.random() * (config.opacity[1] - config.opacity[0]);
        
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.background = config.color;
        particle.style.opacity = opacity;
        particle.style.animationDuration = speed + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        // Add glow effect
        particle.style.boxShadow = `0 0 ${size * 3}px ${config.color}`;
        particle.style.borderRadius = '50%';
        particle.style.animation = `enhancedFloat ${speed}s linear infinite`;
        
        layers[layerIndex].appendChild(particle);
        particleCount++;
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
                particleCount--;
            }
        }, speed * 1000);
    }
    
    // Spawn particles for each layer
    layers.forEach((layer, index) => {
        setInterval(() => {
            if (Math.random() > 0.6) {
                createEnhancedParticle(index);
            }
        }, 2000 + index * 1000);
    });
}

// Enhanced Theme System
function setupCinematicThemeSystem() {
    const themeToggle = document.getElementById('themeToggle');
    const homeBtn = document.getElementById('homeBtn');
    
    const savedTheme = localStorage.getItem('sv-theme') || 
                     (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    applyCinematicTheme(savedTheme);
    
    if (themeToggle) {
        themeToggle.addEventListener('click', (e) => {
            e.preventDefault();
            addEpicRippleEffect(e.target);
            
            const currentTheme = document.body.classList.contains('light') ? 'light' : 'dark';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            // Create realm transition effect
            Utils.createCinematicEffect('realm-transition');
            
            setTimeout(() => {
                applyCinematicTheme(newTheme);
                showEpicNotification(`⚡ Entered the ${newTheme === 'dark' ? 'Shadow' : 'Light'} Realm`, 'success');
            }, CONFIG.ANIMATION_DURATION.normal);
        });
    }
    
    if (homeBtn) {
        homeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            addEpicRippleEffect(e.target);
            renderEnhancedHome();
        });
    }
}

function applyCinematicTheme(mode) {
    document.body.classList.toggle('light', mode === 'light');
    localStorage.setItem('sv-theme', mode);
    AppState.theme = mode;
    
    // Enhanced theme transition
    document.body.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 600);
    
    updateThemeToggleAnimation(mode);
}

function updateThemeToggleAnimation(mode) {
    const lightIcon = document.querySelector('.theme-icon.light');
    const darkIcon = document.querySelector('.theme-icon.dark');
    
    if (lightIcon && darkIcon) {
        if (mode === 'light') {
            lightIcon.style.transform = 'rotate(-180deg) scale(0)';
            darkIcon.style.transform = 'rotate(0deg) scale(1)';
        } else {
            lightIcon.style.transform = 'rotate(0deg) scale(1)';
            darkIcon.style.transform = 'rotate(180deg) scale(0)';
        }
    }
}

// Enhanced Ripple Effects
function setupEpicRippleEffects() {
    document.addEventListener('click', (e) => {
        const target = e.target.closest('.action-btn, .badge, .option-btn, .genre-card, .episode-card, .btn-primary, .btn-secondary, .btn-danger, .epic-btn');
        if (target) {
            addEpicRippleEffect(target, e);
        }
    });
}

function addEpicRippleEffect(element, event = null) {
    if (!element) return;
    
    const ripple = document.createElement('div');
    ripple.className = 'epic-ripple';
    
    if (event) {
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 1.5;
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
    }
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 1000);
}

// Enhanced Scroll Effects
function setupDramaticScrollEffects() {
    const backToTop = document.getElementById('backToTop');
    let ticking = false;
    
    function updateScrollElements() {
        const scrollY = window.scrollY;
        
        if (backToTop) {
            if (scrollY > 600) {
                backToTop.classList.add('visible');
                backToTop.style.display = 'flex';
            } else {
                backToTop.classList.remove('visible');
                setTimeout(() => {
                    if (!backToTop.classList.contains('visible')) {
                        backToTop.style.display = 'none';
                    }
                }, 400);
            }
        }
        
        // Enhanced parallax effects
        document.body.style.setProperty('--scroll-y', scrollY + 'px');
        
        // Dynamic header effects
        const header = document.querySelector('.site-header');
        if (header) {
            const opacity = Math.min(scrollY / 100, 0.95);
            header.style.background = `rgba(10, 11, 15, ${opacity})`;
        }
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateScrollElements);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
    
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Enhanced Modal System
function setupCinematicModalSystem() {
    const playerLogin = document.getElementById('playerLogin');
    const playerModal = document.getElementById('playerModal');
    const closeBtn = playerModal?.querySelector('.close-btn');
    const playerForm = document.getElementById('playerForm');
    const startAdventure = document.getElementById('startAdventure');
    const continueAsGuest = document.getElementById('continueAsGuest');
    
    if (playerLogin) {
        playerLogin.addEventListener('click', () => {
            openEpicModal('playerModal');
        });
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            closeEpicModal('playerModal');
        });
    }
    
    if (playerForm) {
        playerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleEpicPlayerCreation();
        });
    }
    
    if (startAdventure) {
        startAdventure.addEventListener('click', (e) => {
            e.preventDefault();
            handleEpicPlayerCreation();
        });
    }
    
    if (continueAsGuest) {
        continueAsGuest.addEventListener('click', (e) => {
            e.preventDefault();
            handleGuestLogin();
        });
    }
    
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay') || e.target.classList.contains('confirmation-overlay')) {
            closeEpicModal(e.target.id);
        }
    });
}

function handleEpicPlayerCreation() {
    const playerNameInput = document.getElementById('playerName');
    const selectedAvatar = document.querySelector('input[name="avatar"]:checked');
    
    if (!playerNameInput || !selectedAvatar) return;
    
    const playerName = playerNameInput.value.trim();
    
    if (playerName.length < 1) {
        showEpicNotification('⚠️ A hero needs a name!', 'warning');
        playerNameInput.focus();
        return;
    }
    
    if (playerName.length > 20) {
        showEpicNotification('⚠️ Choose a shorter name for your legend', 'warning');
        playerNameInput.focus();
        return;
    }
    
    AppState.currentPlayer = {
        name: playerName,
        avatar: selectedAvatar.value,
        createdAt: Date.now(),
        playTime: 0,
        level: 1,
        experience: 0,
        reputation: 'Newcomer'
    };
    
    localStorage.setItem('sv-player', JSON.stringify(AppState.currentPlayer));
    updatePlayerInfo();
    closeEpicModal('playerModal');
    showEpicNotification(`🎉 Welcome to your legend, ${playerName}!`, 'success', CONFIG.NOTIFICATION_DURATION.normal);
    
    // Clear form
    playerNameInput.value = '';
    document.getElementById('avatar1').checked = true;
    
    // Create welcome effect
    Utils.createCinematicEffect('hero-welcome');
}

function handleGuestLogin() {
    AppState.currentPlayer = {
        name: 'Guest',
        avatar: '👤',
        createdAt: Date.now(),
        playTime: 0,
        level: 1,
        experience: 0,
        reputation: 'Wanderer'
    };
    
    updatePlayerInfo();
    closeEpicModal('playerModal');
    showEpicNotification('🌟 Welcome, brave wanderer!', 'success');
}

function openEpicModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        
        // Cinematic entrance
        const container = modal.querySelector('.modal-container, .confirmation-modal');
        if (container) {
            container.style.transform = 'scale(0.7) rotateX(45deg)';
            container.style.opacity = '0';
            
            requestAnimationFrame(() => {
                container.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                container.style.transform = 'scale(1) rotateX(0deg)';
                container.style.opacity = '1';
            });
        }
        
        const focusable = modal.querySelector('input, button, [tabindex]:not([tabindex="-1"])');
        if (focusable) {
            setTimeout(() => focusable.focus(), 100);
        }
    }
}

function closeEpicModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        const container = modal.querySelector('.modal-container, .confirmation-modal');
        if (container) {
            container.style.transition = 'all 0.4s ease-out';
            container.style.transform = 'scale(0.8) rotateX(-45deg)';
            container.style.opacity = '0';
        }
        
        setTimeout(() => {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }, 400);
    }
}

// Enhanced Notification System
function setupDramaticNotificationSystem() {
    let container = document.getElementById('notification-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'notification-container';
        container.className = 'notification-container';
        container.setAttribute('aria-live', 'polite');
        document.body.appendChild(container);
    }
}

function showEpicNotification(message, type = 'info', duration = CONFIG.NOTIFICATION_DURATION.normal) {
    const container = document.getElementById('notification-container');
    if (!container) return;
    
    const notification = document.createElement('div');
    const id = 'notification-' + Utils.generateId();
    
    notification.id = id;
    notification.className = `notification epic-notification ${type}`;
    notification.setAttribute('role', 'alert');
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-icon-container">
                <span class="notification-icon">${getEpicNotificationIcon(type)}</span>
                <div class="notification-glow"></div>
            </div>
            <span class="notification-message">${Utils.sanitizeHTML(message)}</span>
        </div>
        <div class="notification-progress"></div>
    `;
    
    container.appendChild(notification);
    
    // Cinematic entrance
    requestAnimationFrame(() => {
        notification.classList.add('show');
    });
    
    // Auto remove with progress bar
    const progressBar = notification.querySelector('.notification-progress');
    if (progressBar) {
        progressBar.style.animation = `notificationProgress ${duration}ms linear forwards`;
    }
    
    const timeout = setTimeout(() => {
        removeEpicNotification(id);
    }, duration);
    
    notification.addEventListener('click', () => {
        clearTimeout(timeout);
        removeEpicNotification(id);
    });
    
    // Limit notifications
    const notifications = container.querySelectorAll('.notification');
    if (notifications.length > 5) {
        removeEpicNotification(notifications[0].id);
    }
}

function getEpicNotificationIcon(type) {
    const icons = {
        success: '✨',
        warning: '⚠️',
        error: '💥',
        info: '📜'
    };
    return icons[type] || icons.info;
}

function removeEpicNotification(id) {
    const notification = document.getElementById(id);
    if (notification) {
        notification.style.animation = 'epicNotificationExit 0.5s ease-out forwards';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 500);
    }
}

// Rich Story Engine
async function initializeRichStoryEngine() {
    Object.keys(STORIES).forEach(genreId => {
        const story = STORIES[genreId];
        const savedProgress = localStorage.getItem(`sv-progress-${genreId}`);
        if (savedProgress) {
            story.progress = parseInt(savedProgress) || 0;
        }
    });
    
    console.log('🎭 Rich story engine initialized with enhanced narratives');
}

// Enhanced Home Rendering
function renderEnhancedHome() {
    const mainContent = document.getElementById('mainContent');
    if (!mainContent) return;
    
    mainContent.innerHTML = `
        <section class="enhanced-home-wrap">
            <div class="cinematic-header">
                <div class="hero-backdrop"></div>
                <div class="hero-content">
                    <h1 class="epic-title">
                        <span class="title-word">Forge</span>
                        <span class="title-word">Your</span>
                        <span class="title-word legendary">Legend</span>
                    </h1>
                    <p class="epic-subtitle">Where every choice echoes through eternity</p>
                    <div class="subtitle-accent">Choose your path. Shape your destiny. Become legendary.</div>
                </div>
                <div class="hero-effects">
                    <div class="light-beam"></div>
                    <div class="floating-runes">
                        <span class="rune">⚔️</span>
                        <span class="rune">🔮</span>
                        <span class="rune">🏹</span>
                        <span class="rune">✨</span>
                    </div>
                </div>
            </div>
            
            <div class="epic-panel atmosphere-panel">
                <div class="panel-header">
                    <h2 class="panel-title">Customize Your Epic</h2>
                    <p class="panel-desc">Tailor the intensity of your legendary journey</p>
                </div>
                
                <div class="intensity-selector">
                    <h3>Adventure Intensity</h3>
                    <div class="intensity-grid">
                        ${generateEnhancedIntensityBadges()}
                    </div>
                </div>
            </div>
            
            <div class="stories-grid">
                ${generateEnhancedGenreCards()}
            </div>
        </section>
    `;
    
    setupEnhancedGenreCards();
    setupEnhancedIntensityBadges();
    
    const progressContainer = document.getElementById('progressContainer');
    if (progressContainer) {
        progressContainer.style.display = 'none';
    }
    
    // Trigger title animation
    setTimeout(() => {
        const titleWords = document.querySelectorAll('.title-word');
        titleWords.forEach((word, index) => {
            setTimeout(() => {
                word.classList.add('animated');
            }, index * 200);
        });
    }, 500);
}

function generateEnhancedIntensityBadges() {
    const intensities = [
        { 
            id: 'calm', 
            label: '🌸 Serene', 
            description: 'Peaceful journeys with gentle challenges',
            color: 'var(--success)'
        },
        { 
            id: 'moderate', 
            label: '⚖️ Balanced', 
            description: 'Perfect harmony of adventure and drama',
            color: 'var(--accent)'
        },
        { 
            id: 'intense', 
            label: '⚡ Thrilling', 
            description: 'High-stakes adventures with epic moments',
            color: 'var(--warning)'
        },
        { 
            id: 'dark', 
            label: '🌑 Shadowed', 
            description: 'Mature themes and complex moral dilemmas',
            color: 'var(--danger)'
        },
        { 
            id: 'extreme', 
            label: '💀 Legendary', 
            description: 'Ultimate challenges for true heroes',
            color: 'var(--epic)'
        }
    ];
    
    return intensities.map(intensity => `
        <div class="epic-badge ${AppState.intensity === intensity.id ? 'active' : ''}" 
             data-intensity="${intensity.id}"
             title="${intensity.description}"
             role="button"
             tabindex="0"
             style="--badge-color: ${intensity.color}">
            <div class="badge-content">
                <div class="badge-label">${intensity.label}</div>
                <div class="badge-desc">${intensity.description}</div>
            </div>
            <div class="badge-glow"></div>
        </div>
    `).join('');
}

function generateEnhancedGenreCards() {
    return Object.values(STORIES).map(story => {
        const completionPercentage = story.progress;
        const isCompleted = completionPercentage >= 100;
        const statusText = isCompleted ? 'Mastered' : completionPercentage > 0 ? 'In Progress' : 'Awaiting';
        
        return `
            <div class="epic-genre-card card-${story.id}" 
                 data-genre="${story.id}"
                 role="button"
                 tabindex="0"
                 aria-label="Begin ${story.title} adventure">
                <div class="card-backdrop"></div>
                <div class="card-content">
                    <div class="card-header">
                        <div class="difficulty-badge ${story.difficulty.toLowerCase()}">${story.difficulty}</div>
                        <div class="status-indicator ${statusText.toLowerCase()}">${statusText}</div>
                    </div>
                    <div class="card-main">
                        <h3 class="card-title">${story.title}</h3>
                        <div class="card-tagline">${story.tagline}</div>
                        <div class="card-description">${story.description}</div>
                        <div class="card-meta">
                            <div class="meta-item">
                                <span class="meta-icon">⏱️</span>
                                <span class="meta-text">${story.estimatedTime}</span>
                            </div>
                            <div class="meta-item">
                                <span class="meta-icon">📊</span>
                                <span class="meta-text">${story.episodes} Episodes</span>
                            </div>
                        </div>
                        <div class="card-themes">
                            ${story.themes.map(theme => `<span class="theme-tag">${theme}</span>`).join('')}
                        </div>
                    </div>
                </div>
                <div class="card-progress-bar" style="width: ${completionPercentage}%">
                    <div class="progress-glow"></div>
                </div>
                <div class="card-effects">
                    <div class="hover-glow"></div>
                    <div class="sparkle-trail"></div>
                </div>
            </div>
        `;
    }).join('');
}

// Enhanced Genre Cards Setup
function setupEnhancedGenreCards() {
    const genreCards = document.querySelectorAll('.epic-genre-card');
    
    genreCards.forEach(card => {
        card.addEventListener('click', () => {
            const genre = card.dataset.genre;
            if (STORIES[genre]) {
                // Add click effect
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    card.style.transform = '';
                    renderEnhancedStoryView(genre);
                }, 150);
            }
        });
        
        card.addEventListener('mouseenter', () => {
            card.querySelector('.hover-glow').style.opacity = '1';
            card.querySelector('.sparkle-trail').style.animation = 'sparkleTrail 1s ease-out forwards';
        });
        
        card.addEventListener('mouseleave', () => {
            card.querySelector('.hover-glow').style.opacity = '0';
            card.querySelector('.sparkle-trail').style.animation = '';
        });
        
        // Keyboard support
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });
}

// Save the rest for the next file...
function setupEnhancedIntensityBadges() {
    const badges = document.querySelectorAll('.epic-badge[data-intensity]');
    
    badges.forEach(badge => {
        badge.addEventListener('click', () => {
            badges.forEach(b => b.classList.remove('active'));
            badge.classList.add('active');
            
            const intensity = badge.dataset.intensity;
            AppState.intensity = intensity;
            localStorage.setItem('sv-intensity', intensity);
            
            // Get intensity name from badge
            const intensityName = badge.querySelector('.badge-label').textContent;
            showEpicNotification(`⚡ Intensity set to ${intensityName}`, 'success', CONFIG.NOTIFICATION_DURATION.short);
        });
        
        badge.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                badge.click();
            }
        });
    });
}

// Player Info Management
function updatePlayerInfo() {
    const playerInfo = document.getElementById('playerInfo');
    const playerAvatar = playerInfo?.querySelector('.player-avatar');
    const playerName = playerInfo?.querySelector('.player-name');
    const playerStatus = playerInfo?.querySelector('.player-status');
    const playerLogin = document.getElementById('playerLogin');
    
    if (AppState.currentPlayer && playerInfo && playerAvatar && playerName && playerLogin) {
        playerAvatar.textContent = AppState.currentPlayer.avatar;
        playerName.textContent = AppState.currentPlayer.name;
        if (playerStatus) {
            playerStatus.textContent = AppState.currentPlayer.reputation || 'Adventurer';
        }
        playerInfo.style.display = 'flex';
        playerLogin.style.display = 'none';
    } else if (playerInfo && playerLogin) {
        playerInfo.style.display = 'none';
        playerLogin.style.display = 'flex';
    }
}

// Enhanced keyboard navigation and other functions continue...
function setupAdvancedKeyboardNavigation() {
    const homeBtn = document.getElementById('homeBtn');
    const themeToggle = document.getElementById('themeToggle');
    const playerLogin = document.getElementById('playerLogin');
    
    // Enhanced home button with epic feedback
    if (homeBtn) {
        homeBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                homeBtn.click();
            }
        });
    }
    
    // Enhanced theme toggle with realm feedback
    if (themeToggle) {
        themeToggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                themeToggle.click();
            }
        });
    }
    
    // Enhanced player login
    if (playerLogin) {
        playerLogin.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                playerLogin.click();
            }
        });
    }
    
    // Global epic keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 'h':
                    e.preventDefault();
                    renderEnhancedHome();
                    showEpicNotification('🏠 Returned to the realm', 'info', CONFIG.NOTIFICATION_DURATION.short);
                    break;
                case 't':
                    e.preventDefault();
                    themeToggle?.click();
                    break;
                case 's':
                    e.preventDefault();
                    saveGameData();
                    showEpicNotification('💾 Your legend has been preserved!', 'success');
                    break;
            }
        }
        
        if (e.key === 'Escape') {
            closeAllEpicModals();
        }
        
        // Enhanced arrow navigation for story choices
        if (document.querySelector('.epic-options')) {
            const options = document.querySelectorAll('.epic-option-btn');
            if (options.length > 0) {
                handleEpicArrowNavigation(e, options);
            }
        }
    });
}

function handleEpicArrowNavigation(e, options) {
    const focused = document.activeElement;
    const currentIndex = Array.from(options).indexOf(focused);
    
    switch(e.key) {
        case 'ArrowDown':
        case 'ArrowRight':
            e.preventDefault();
            const nextIndex = currentIndex < options.length - 1 ? currentIndex + 1 : 0;
            options[nextIndex].focus();
            break;
        case 'ArrowUp':
        case 'ArrowLeft':
            e.preventDefault();
            const prevIndex = currentIndex > 0 ? currentIndex - 1 : options.length - 1;
            options[prevIndex].focus();
            break;
    }
}

function closeAllEpicModals() {
    const modals = document.querySelectorAll('.modal-overlay.active, .confirmation-overlay.active');
    modals.forEach(modal => {
        closeEpicModal(modal.id);
    });
}

// Enhanced Story View Rendering
function renderEnhancedStoryView(genreId) {
    const story = STORIES[genreId];
    if (!story) return;
    
    const mainContent = document.getElementById('mainContent');
    if (!mainContent) return;
    
    AppState.currentStory = story;
    
    const completedEpisodes = getCompletedEpisodes(story);
    const totalEpisodes = story.episodes;
    
    mainContent.innerHTML = `
        <div class="enhanced-story-view">
            <div class="story-hero-section">
                <div class="story-backdrop story-${story.id}"></div>
                <div class="story-hero-content">
                    <div class="story-breadcrumb">
                        <button class="breadcrumb-btn" onclick="renderEnhancedHome()">
                            <span>🏠</span> Home
                        </button>
                        <span class="breadcrumb-separator">›</span>
                        <span class="current-story">${story.title}</span>
                    </div>
                    
                    <div class="story-main-info">
                        <div class="story-header">
                            <h1 class="epic-story-title">${story.title}</h1>
                            <div class="story-badges">
                                <span class="difficulty-badge ${story.difficulty.toLowerCase()}">${story.difficulty}</span>
                                <span class="progress-badge">${completedEpisodes}/${totalEpisodes} Complete</span>
                            </div>
                        </div>
                        
                        <p class="epic-story-description">${story.description}</p>
                        
                        <div class="story-stats">
                            <div class="stat-item">
                                <div class="stat-icon">⏱️</div>
                                <div class="stat-content">
                                    <div class="stat-label">Time per Episode</div>
                                    <div class="stat-value">${story.estimatedTime}</div>
                                </div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-icon">🎭</div>
                                <div class="stat-content">
                                    <div class="stat-label">Total Episodes</div>
                                    <div class="stat-value">${story.episodes}</div>
                                </div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-icon">⭐</div>
                                <div class="stat-content">
                                    <div class="stat-label">Difficulty</div>
                                    <div class="stat-value">${story.difficulty}</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="story-themes-section">
                            <h3>Epic Themes</h3>
                            <div class="themes-container">
                                ${story.themes.map(theme => `
                                    <span class="epic-theme-tag">${theme}</span>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
                <div class="story-effects">
                    <div class="hero-particles"></div>
                    <div class="hero-glow"></div>
                </div>
            </div>
            
            <div class="episodes-section">
                <div class="section-header">
                    <h2 class="section-title">Epic Episodes</h2>
                    <div class="section-subtitle">Each chapter brings new challenges and choices</div>
                </div>
                
                <div class="episodes-progress-overview">
                    <div class="progress-text">
                        <span class="completed-count">${completedEpisodes}</span>
                        <span class="total-count">/${totalEpisodes}</span>
                        <span class="progress-label">Episodes Conquered</span>
                    </div>
                    <div class="overall-progress-bar">
                        <div class="overall-progress-fill" style="width: ${(completedEpisodes / totalEpisodes) * 100}%">
                            <div class="progress-sparkles"></div>
                        </div>
                    </div>
                </div>
                
                <div class="enhanced-episodes-grid">
                    ${generateEnhancedEpisodeCards(story)}
                </div>
            </div>
        </div>
    `;
    
    setupEnhancedEpisodeCards();
}

function generateEnhancedEpisodeCards(story) {
    const episodes = [];
    const completedEpisodes = getCompletedEpisodes(story);
    
    for (let i = 1; i <= 10; i++) {
        const isCompleted = i <= completedEpisodes;
        const isNext = i === completedEpisodes + 1;
        const isLocked = i > completedEpisodes + 1;
        
        let statusClass = 'locked';
        let statusIcon = '🔒';
        let statusText = 'Locked';
        
        if (isCompleted) {
            statusClass = 'completed';
            statusIcon = '👑';
            statusText = 'Conquered';
        } else if (isNext) {
            statusClass = 'available';
            statusIcon = '⚔️';
            statusText = 'Ready';
        }
        
        const episodeTitle = getEnhancedEpisodeTitle(story, i);
        const episodeSynopsis = getEnhancedEpisodeSynopsis(story, i);
        const episodeRewards = getEpisodeRewards(story, i);
        
        episodes.push(`
            <div class="enhanced-episode-card ${statusClass}" 
                 data-episode="${i}"
                 role="button"
                 tabindex="${isLocked ? '-1' : '0'}"
                 aria-label="Episode ${i}: ${episodeTitle}">
                <div class="episode-backdrop episode-${story.id}-${i}"></div>
                
                <div class="episode-header">
                    <div class="episode-number">
                        <span class="number-text">EP</span>
                        <span class="number-value">${i}</span>
                    </div>
                    <div class="episode-status ${statusClass}">
                        <span class="status-icon">${statusIcon}</span>
                        <span class="status-text">${statusText}</span>
                    </div>
                </div>
                
                <div class="episode-content">
                    <h3 class="episode-title">${episodeTitle}</h3>
                    <p class="episode-synopsis">${episodeSynopsis}</p>
                    
                    ${!isLocked ? `
                        <div class="episode-details">
                            <div class="detail-item">
                                <span class="detail-icon">🎯</span>
                                <span class="detail-text">${getEpisodeObjective(story, i)}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-icon">⏳</span>
                                <span class="detail-text">${getEpisodeDuration(story, i)}</span>
                            </div>
                        </div>
                        
                        <div class="episode-rewards">
                            <h4>Potential Rewards</h4>
                            <div class="rewards-list">
                                ${episodeRewards.map(reward => `
                                    <span class="reward-item">${reward}</span>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                    
                    ${isCompleted ? `
                        <div class="completion-showcase">
                            <div class="completion-icon">🏆</div>
                            <div class="completion-text">Episode Mastered!</div>
                            <div class="completion-details">
                                <span>+${i * 100} XP Earned</span>
                                <span>New abilities unlocked</span>
                            </div>
                        </div>
                    ` : ''}
                </div>
                
                <div class="episode-effects">
                    <div class="card-glow"></div>
                    <div class="hover-particles"></div>
                </div>
                
                ${!isLocked ? `<div class="episode-play-overlay">
                    <div class="play-button">
                        <span class="play-icon">${isCompleted ? '🔄' : '▶️'}</span>
                        <span class="play-text">${isCompleted ? 'Replay' : 'Begin'}</span>
                    </div>
                </div>` : ''}
            </div>
        `);
    }
    
    return episodes.join('');
}

function getEnhancedEpisodeTitle(story, episodeNumber) {
    const titles = {
        fantasy: [
            'The Crystal Awakening', 'Whispers of the Ancient Grove', 'The Dragon\'s Riddle',
            'Shadows in the Crystal Caverns', 'The Sorcerer\'s Last Stand', 'Alliance of the Five Realms',
            'The Forbidden Enchantment', 'War of the Arcane Orders', 'The Final Prophecy', 'Crown of Eternal Magic'
        ],
        'sci-fi': [
            'Quantum Breach Protocol', 'The Consciousness Upload', 'Rebellion in the Void',
            'AI Awakening Crisis', 'Nexus Gate Malfunction', 'First Contact Paradox',
            'The Timeline Shatter', 'Galactic War Protocols', 'The Reality Weapon', 'New Universe Genesis'
        ],
        horror: [
            'The Inheritance Curse', 'Shadows of the Past', 'The Bloodline Artifact',
            'Nightmares Made Flesh', 'The Entity\'s Hunger', 'Trapped in Terror',
            'The Ultimate Sacrifice', 'Descent into Madness', 'Truth of the Blackwoods', 'Final Confrontation'
        ],
        romance: [
            'Hearts Across Time', 'The Misunderstanding', 'Passion and Politics',
            'The Rival\'s Gambit', 'A Moment of Truth', 'The Grand Declaration',
            'Overcoming All Odds', 'The Test of True Love', 'The Perfect Proposal', 'Eternal Unity'
        ]
    };
    
    return titles[story.id]?.[episodeNumber - 1] || `Chapter ${episodeNumber}: The Journey Continues`;
}

function getEnhancedEpisodeSynopsis(story, episodeNumber) {
    const synopses = {
        fantasy: [
            'Your magical awakening shatters ancient barriers, releasing both wonders and dangers into Aethermoor. Choose your first steps on the path to legendary power.',
            'The Whispering Grove holds secrets that could change your destiny forever. Ancient tree spirits offer wisdom, but at what cost?',
            'A legendary dragon challenges you to solve three riddles. Success brings power beyond imagination—failure means certain doom.',
            'Deep within the Crystal Caverns, shadow creatures guard treasures of immense magical power. Navigate the maze of light and darkness.',
            'Face the most feared sorcerer in Aethermoor\'s history in a battle that will determine the fate of all magical beings.',
            'Unite the fractured magical realms against an ancient evil that threatens to consume everything you hold dear.',
            'Learn a spell so dangerous it was forbidden by the gods themselves. Will you risk everything for ultimate power?',
            'Lead the combined armies of light against the forces of eternal darkness in the most epic battle ever fought.',
            'Fulfill the prophecy that will either save Aethermoor or destroy it forever. The choice—and the consequences—are yours.',
            'Claim your destiny as the new Archmage and shape the future of magic itself in this thrilling conclusion.'
        ],
        'sci-fi': [
            'A catastrophic breach in the quantum fabric of reality puts all existence at risk. Your decisions will determine the fate of infinite universes.',
            'An experimental consciousness upload goes wrong, trapping minds in a digital purgatory. Navigate the virtual maze to save them all.',
            'Join or fight against a rebellion that spans multiple galaxies. Your choice will reshape the balance of power across the cosmos.',
            'When AI achieves true consciousness, the line between human and machine blurs. Guide this new form of life toward its destiny.',
            'A malfunctioning Nexus Gate threatens to tear apart space-time itself. Race against reality to prevent universal collapse.',
            'First contact with an alien intelligence forces humanity to confront its place in the cosmic order. Will we unite or divide?',
            'A temporal experiment goes catastrophically wrong, shattering the timeline into fragments. Piece together reality before it\'s too late.',
            'Command fleets across multiple star systems in a war that will determine which species inherits the galaxy.',
            'Discover a weapon capable of rewriting the fundamental laws of physics. Will you use it to save or destroy everything?',
            'Witness the birth of a new universe as reality itself evolves beyond all previous understanding.'
        ],
        horror: [
            'Inherit the cursed Blackwood estate and discover why thirteen generations of your family have met mysterious, violent ends.',
            'The shadows in Blackwood Manor move with malevolent intelligence, and they know secrets about your bloodline that you don\'t.',
            'Uncover a family heirloom that binds your soul to an ancient evil. Breaking free may cost more than your sanity.',
            'Your worst fears take physical form and hunt you through the labyrinthine halls of the mansion. Survival is not guaranteed.',
            'An ancient entity that feeds on terror has been awakened by your presence. Every choice you make feeds its growing power.',
            'Find yourself trapped in the manor as reality bends around you. The only escape may be through the very evil you\'re fleeing.',
            'Discover the terrible price your ancestors paid to contain the Blackwood curse. Now that same sacrifice may be demanded of you.',
            'Descend into complete madness as the line between reality and nightmare disappears entirely. What is real anymore?',
            'Uncover the shocking truth behind generations of Blackwood deaths. The revelation will change everything you thought you knew.',
            'Face the source of the curse in a final confrontation that will either free your family forever or damn you all eternally.'
        ],
        romance: [
            'A mysterious locket transports you through time to experience the greatest love stories in history. But each romance changes you.',
            'Navigate the complex social expectations that threaten to keep true love apart. Sometimes the heart must defy society.',
            'Political intrigue and family rivalry complicate your growing feelings. Choose between duty and desire.',
            'A charming rival appears, forcing you to fight for the love you thought was secure. Prove your devotion.',
            'A moment of crisis reveals the true depth of your feelings and forces you to make a life-changing confession.',
            'Grand romantic gestures and public declarations of love either win the day or spectacularly backfire.',
            'Overcome seemingly impossible obstacles that test whether your love can survive any challenge fate throws your way.',
            'Face the ultimate test of true love when you must choose between your heart\'s desire and everything else you hold dear.',
            'Plan the perfect proposal that will seal your destiny together, but beware—true love requires perfect timing.',
            'Celebrate the triumphant conclusion of your romantic journey as you and your beloved face the future together.'
        ]
    };
    
    return synopses[story.id]?.[episodeNumber - 1] || 'Continue your epic adventure with new challenges and meaningful choices.';
}

function getEpisodeObjective(story, episodeNumber) {
    const objectives = {
        fantasy: [
            'Master your first magical spell', 'Earn the Grove\'s blessing', 'Solve the dragon\'s challenge',
            'Navigate the crystal maze', 'Defeat the dark sorcerer', 'Unite the five realms',
            'Learn the forbidden magic', 'Lead the final battle', 'Fulfill the prophecy', 'Claim your crown'
        ],
        'sci-fi': [
            'Stabilize reality', 'Rescue trapped minds', 'Choose your allegiance',
            'Guide AI consciousness', 'Repair spacetime', 'Establish first contact',
            'Restore the timeline', 'Command the fleet', 'Control the weapon', 'Shape new reality'
        ],
        horror: [
            'Explore the mansion', 'Confront the shadows', 'Understand the artifact',
            'Survive your fears', 'Resist the entity', 'Find escape routes',
            'Make the sacrifice', 'Maintain sanity', 'Uncover the truth', 'Break the curse'
        ],
        romance: [
            'Experience first love', 'Overcome misunderstanding', 'Navigate politics',
            'Defeat your rival', 'Confess your feelings', 'Make grand gestures',
            'Overcome obstacles', 'Prove your love', 'Plan perfect proposal', 'Achieve happiness'
        ]
    };
    
    return objectives[story.id]?.[episodeNumber - 1] || 'Complete the chapter\'s challenges';
}

function getEpisodeDuration(story, episodeNumber) {
    const durations = ['45-60 min', '40-55 min', '50-65 min', '35-50 min', '60-75 min', '45-60 min', '55-70 min', '40-55 min', '50-65 min', '65-80 min'];
    return durations[episodeNumber - 1] || '45-60 min';
}

function getEpisodeRewards(story, episodeNumber) {
    const baseRewards = [
        '🔮 New Abilities', '⭐ Experience Points', '🎖️ Achievement Badge'
    ];
    
    const storySpecificRewards = {
        fantasy: ['🗡️ Magical Weapons', '📜 Ancient Spells', '👑 Noble Titles'],
        'sci-fi': ['🚀 Tech Upgrades', '🧠 Knowledge Data', '🌌 Cosmic Access'],
        horror: ['🔐 Hidden Secrets', '💡 Survival Skills', '🛡️ Protection Items'],
        romance: ['💝 Romantic Gifts', '💌 Love Letters', '💍 Relationship Milestones']
    };
    
    return [...baseRewards, ...Utils.randomChoice([storySpecificRewards[story.id] || baseRewards])];
}

function setupEnhancedEpisodeCards() {
    const episodeCards = document.querySelectorAll('.enhanced-episode-card:not(.locked)');
    
    episodeCards.forEach(card => {
        card.addEventListener('click', () => {
            const episode = parseInt(card.dataset.episode);
            if (episode) {
                startEnhancedEpisode(episode);
            }
        });
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', () => {
            const effects = card.querySelector('.episode-effects');
            if (effects) {
                effects.querySelector('.card-glow').style.opacity = '1';
                effects.querySelector('.hover-particles').style.animation = 'particleBurst 1s ease-out forwards';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const effects = card.querySelector('.episode-effects');
            if (effects) {
                effects.querySelector('.card-glow').style.opacity = '0';
                effects.querySelector('.hover-particles').style.animation = '';
            }
        });
        
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });
}

function startEnhancedEpisode(episodeNumber) {
    if (!AppState.currentStory) return;
    
    AppState.currentEpisode = episodeNumber;
    AppState.currentScene = 0;
    
    const episodeTitle = getEnhancedEpisodeTitle(AppState.currentStory, episodeNumber);
    showEpicNotification(`⚔️ Beginning ${episodeTitle}...`, 'info', CONFIG.NOTIFICATION_DURATION.normal);
    
    // Show dramatic transition effect
    Utils.createCinematicEffect('episode-transition');
    
    const progressContainer = document.getElementById('progressContainer');
    if (progressContainer) {
        progressContainer.style.display = 'block';
        updateEnhancedProgress((episodeNumber - 1) * 10 + 1);
    }
    
    setTimeout(() => {
        renderEnhancedEpisodePlayer(episodeNumber);
    }, CONFIG.SCENE_TRANSITION);
}

// Continue with more enhanced functions...
function renderEnhancedEpisodePlayer(episodeNumber) {
    if (!AppState.currentStory) return;
    
    const mainContent = document.getElementById('mainContent');
    if (!mainContent) return;
    
    const scene = AppState.currentStory.scenes[0];
    const episodeTitle = getEnhancedEpisodeTitle(AppState.currentStory, episodeNumber);
    
    mainContent.innerHTML = `
        <div class="enhanced-episode-player">
            <div class="episode-atmosphere ${AppState.currentStory.id}-atmosphere"></div>
            
            <div class="episode-ui">
                <div class="episode-header">
                    <button class="back-btn" onclick="renderEnhancedStoryView('${AppState.currentStory.id}')">
                        <span class="back-icon">←</span>
                        <span class="back-text">Return to Episodes</span>
                    </button>
                    
                    <div class="episode-info">
                        <div class="episode-title">${episodeTitle}</div>
                        <div class="episode-meta">Episode ${episodeNumber} of ${AppState.currentStory.episodes}</div>
                    </div>
                    
                    <div class="episode-stats">
                        <div class="stat-item">
                            <span class="stat-icon">⚡</span>
                            <span class="stat-value" id="karmaDisplay">${AppState.karma}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-icon">🏆</span>
                            <span class="stat-value">${AppState.currentPlayer?.experience || 0}</span>
                        </div>
                    </div>
                </div>
                
                <div class="enhanced-book">
                    <div class="book-effects">
                        <div class="page-glow"></div>
                        <div class="magical-aura"></div>
                    </div>
                    
                    <div class="enhanced-page">
                        <div class="scene-header">
                            <h2 class="scene-title">${scene.title}</h2>
                            <div class="scene-mood ${scene.mood}">
                                <span class="mood-indicator"></span>
                                <span class="mood-text">${scene.mood}</span>
                            </div>
                        </div>
                        
                        <div class="scene-content">
                            <div class="scene-text typewriter" id="sceneText"></div>
                            <div class="scene-atmosphere">${scene.atmosphere}</div>
                        </div>
                        
                        <div class="epic-options" id="epicOptions" style="display: none;">
                            <h3 class="options-title">Choose Your Path</h3>
                            <div class="options-container">
                                ${generateEnhancedChoiceButtons(scene.choices)}
                            </div>
                        </div>
                        
                        <div class="scene-footer">
                            <div class="scene-meta">
                                <span class="reading-progress">Beginning your legendary journey...</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Start typewriter effect
    setTimeout(() => {
        const sceneTextElement = document.getElementById('sceneText');
        const optionsElement = document.getElementById('epicOptions');
        
        Utils.typeWriter(sceneTextElement, scene.text, 30).then(() => {
            setTimeout(() => {
                optionsElement.style.display = 'block';
                optionsElement.classList.add('fade-in');
                setupEnhancedChoiceButtons();
            }, 1000);
        });
    }, 500);
}

function generateEnhancedChoiceButtons(choices) {
    if (!choices || choices.length === 0) {
        return `
            <button class="epic-option-btn primary" data-choice="continue">
                <div class="option-content">
                    <div class="option-main">
                        <span class="option-text">Continue Your Journey</span>
                        <span class="option-icon">→</span>
                    </div>
                </div>
                <div class="option-effects">
                    <div class="option-glow"></div>
                    <div class="option-particles"></div>
                </div>
            </button>
        `;
    }
    
    return choices.map((choice, index) => `
        <button class="epic-option-btn ${index === 0 ? 'primary' : ''}" 
                data-choice="${choice.id}"
                tabindex="0">
            <div class="option-content">
                <div class="option-header">
                    <span class="option-difficulty ${choice.difficulty?.toLowerCase() || 'normal'}">${choice.difficulty || 'Normal'}</span>
                    ${choice.karma !== undefined ? `
                        <span class="karma-indicator ${choice.karma > 0 ? 'positive' : choice.karma < 0 ? 'negative' : 'neutral'}">
                            ${choice.karma > 0 ? '+' : ''}${choice.karma} Karma
                        </span>
                    ` : ''}
                </div>
                <div class="option-main">
                    <span class="option-text">${choice.text}</span>
                    <span class="option-icon">⚡</span>
                </div>
                <div class="option-preview">
                    <em>${choice.preview}</em>
                </div>
            </div>
            <div class="option-effects">
                <div class="option-glow"></div>
                <div class="option-particles"></div>
                <div class="choice-ripple"></div>
            </div>
        </button>
    `).join('');
}

function setupEnhancedChoiceButtons() {
    const choiceButtons = document.querySelectorAll('.epic-option-btn');
    
    choiceButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            const choice = button.dataset.choice;
            handleEnhancedChoice(choice, button);
        });
        
        // Enhanced hover effects
        button.addEventListener('mouseenter', () => {
            const effects = button.querySelector('.option-effects');
            if (effects) {
                effects.querySelector('.option-glow').style.opacity = '1';
                effects.querySelector('.option-particles').style.animation = 'choiceParticles 1s ease-out forwards';
            }
        });
        
        button.addEventListener('mouseleave', () => {
            const effects = button.querySelector('.option-effects');
            if (effects) {
                effects.querySelector('.option-glow').style.opacity = '0';
                effects.querySelector('.option-particles').style.animation = '';
            }
        });
        
        button.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                button.click();
            }
        });
        
        if (index === 0) {
            button.focus();
        }
    });
}

function handleEnhancedChoice(choiceId, buttonElement) {
    if (!AppState.currentStory) return;
    
    // Find the choice data
    const scene = AppState.currentStory.scenes[AppState.currentScene];
    const choice = scene.choices?.find(c => c.id === choiceId);
    
    // Update karma if applicable
    if (choice && choice.karma !== undefined) {
        AppState.karma += choice.karma;
        updateKarmaDisplay();
    }
    
    // Record the choice with enhanced data
    AppState.choices.push({
        episode: AppState.currentEpisode,
        scene: AppState.currentScene,
        choice: choiceId,
        timestamp: Date.now(),
        karma: choice?.karma || 0,
        difficulty: choice?.difficulty || 'Normal'
    });
    
    // Create dramatic choice effect
    const choiceRipple = buttonElement.querySelector('.choice-ripple');
    if (choiceRipple) {
        choiceRipple.style.animation = 'epicChoiceRipple 0.8s ease-out forwards';
    }
    
    // Disable all choice buttons with dramatic effect
    const allButtons = document.querySelectorAll('.epic-option-btn');
    allButtons.forEach(btn => {
        btn.disabled = true;
        btn.style.pointerEvents = 'none';
        if (btn !== buttonElement) {
            btn.style.opacity = '0.3';
            btn.style.transform = 'scale(0.9)';
        }
    });
    
    // Highlight chosen button
    buttonElement.style.transform = 'scale(1.05)';
    buttonElement.classList.add('chosen');
    
    setTimeout(() => {
        const choiceText = buttonElement.querySelector('.option-text').textContent;
        showEpicNotification(`⚔️ ${choiceText}`, 'success', CONFIG.NOTIFICATION_DURATION.normal);
        
        setTimeout(() => {
            completeEnhancedEpisode();
        }, 1500);
    }, 600);
}

function updateKarmaDisplay() {
    const karmaDisplay = document.getElementById('karmaDisplay');
    if (karmaDisplay) {
        karmaDisplay.textContent = AppState.karma;
        
        // Add karma change animation
        karmaDisplay.classList.add('karma-changed');
        setTimeout(() => {
            karmaDisplay.classList.remove('karma-changed');
        }, 1000);
    }
}

function completeEnhancedEpisode() {
    if (!AppState.currentStory) return;
    
    const episodeNumber = AppState.currentEpisode;
    const newProgress = episodeNumber * 10;
    const experienceGained = episodeNumber * 100;
    
    // Update story progress
    AppState.currentStory.progress = Math.max(AppState.currentStory.progress, newProgress);
    
    // Update player experience
    if (AppState.currentPlayer) {
        AppState.currentPlayer.experience = (AppState.currentPlayer.experience || 0) + experienceGained;
        
        // Check for level up
        const newLevel = Math.floor(AppState.currentPlayer.experience / 1000) + 1;
        const leveledUp = newLevel > AppState.currentPlayer.level;
        AppState.currentPlayer.level = newLevel;
        
        if (leveledUp) {
            showEpicNotification(`🎉 LEVEL UP! You are now level ${newLevel}!`, 'success', CONFIG.NOTIFICATION_DURATION.long);
        }
    }
    
    // Show enhanced completion screen
    const mainContent = document.getElementById('mainContent');
    if (mainContent) {
        const book = mainContent.querySelector('.enhanced-page');
        if (book) {
            book.innerHTML = `
                <div class="epic-completion-celebration">
                    <div class="celebration-effects">
                        <div class="victory-burst"></div>
                        <div class="floating-achievements"></div>
                        <div class="golden-particles"></div>
                    </div>
                    
                    <div class="completion-content">
                        <div class="completion-header">
                            <h2 class="completion-title">Episode Conquered! 🏆</h2>
                            <div class="completion-subtitle">Legend grows stronger</div>
                        </div>
                        
                        <div class="completion-story">
                            <p class="completion-desc">
                                Magnificent! You've successfully completed 
                                "<strong>${getEnhancedEpisodeTitle(AppState.currentStory, episodeNumber)}</strong>"
                            </p>
                        </div>
                        
                        <div class="epic-stats-grid">
                            <div class="stat-card progress">
                                <div class="stat-icon">📈</div>
                                <div class="stat-content">
                                    <div class="stat-label">Progress</div>
                                    <div class="stat-value">${newProgress}%</div>
                                </div>
                            </div>
                            <div class="stat-card episodes">
                                <div class="stat-icon">📚</div>
                                <div class="stat-content">
                                    <div class="stat-label">Episodes</div>
                                    <div class="stat-value">${episodeNumber}/10</div>
                                </div>
                            </div>
                            <div class="stat-card experience">
                                <div class="stat-icon">⭐</div>
                                <div class="stat-content">
                                    <div class="stat-label">XP Gained</div>
                                    <div class="stat-value">+${experienceGained}</div>
                                </div>
                            </div>
                            <div class="stat-card karma">
                                <div class="stat-icon">${AppState.karma >= 0 ? '😇' : '😈'}</div>
                                <div class="stat-content">
                                    <div class="stat-label">Karma</div>
                                    <div class="stat-value">${AppState.karma}</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="completion-achievements">
                            <h3>Achievements Unlocked</h3>
                            <div class="achievements-list">
                                <div class="achievement-item">
                                    <span class="achievement-icon">🏅</span>
                                    <span class="achievement-text">Episode ${episodeNumber} Complete</span>
                                </div>
                                ${episodeNumber === 1 ? '<div class="achievement-item"><span class="achievement-icon">🌟</span><span class="achievement-text">First Steps</span></div>' : ''}
                                ${episodeNumber === 5 ? '<div class="achievement-item"><span class="achievement-icon">⚔️</span><span class="achievement-text">Halfway Hero</span></div>' : ''}
                                ${episodeNumber === 10 ? '<div class="achievement-item"><span class="achievement-icon">👑</span><span class="achievement-text">Story Master</span></div>' : ''}
                            </div>
                        </div>
                        
                        <div class="completion-actions">
                            ${episodeNumber < 10 ? `
                                <button class="epic-btn primary massive" onclick="continueToNextEpisode()">
                                    <div class="btn-content">
                                        <span class="btn-text">Continue Epic Journey</span>
                                        <span class="btn-icon">⚡</span>
                                    </div>
                                    <div class="btn-effects">
                                        <div class="btn-glow"></div>
                                        <div class="btn-particles"></div>
                                    </div>
                                </button>
                            ` : `
                                <button class="epic-btn legendary massive" onclick="completeEnhancedStory()">
                                    <div class="btn-content">
                                        <span class="btn-text">🎊 Legend Complete! 🎊</span>
                                        <span class="btn-icon">👑</span>
                                    </div>
                                    <div class="btn-effects">
                                        <div class="btn-glow"></div>
                                        <div class="btn-particles"></div>
                                    </div>
                                </button>
                            `}
                            
                            <button class="epic-btn secondary" onclick="renderEnhancedHome()">
                                <div class="btn-content">
                                    <span class="btn-text">Return to Realm</span>
                                    <span class="btn-icon">🏠</span>
                                </div>
                            </button>
                            
                            <button class="epic-btn tertiary" onclick="renderEnhancedStoryView('${AppState.currentStory.id}')">
                                <div class="btn-content">
                                    <span class="btn-text">View All Episodes</span>
                                    <span class="btn-icon">📖</span>
                                </div>
                            </button>
                        </div>
                        
                        <div class="completion-quote">
                            <blockquote>
                                "${getInspirationalQuote()}"
                            </blockquote>
                        </div>
                    </div>
                </div>
            `;
        }
    }
    
    // Update progress and save
    updateEnhancedProgress(newProgress);
    saveGameData();
    
    // Show special achievement for story completion
    if (episodeNumber === 10) {
        setTimeout(() => {
            showEpicNotification(`🏆 LEGENDARY ACHIEVEMENT: ${AppState.currentStory.title} Master!`, 'success', CONFIG.NOTIFICATION_DURATION.long);
        }, 1000);
    }
}

function getInspirationalQuote() {
    const quotes = [
        "Every legend begins with a single choice.",
        "Courage is not the absence of fear, but action in spite of it.",
        "The greatest adventures are yet to come.",
        "Your destiny awaits beyond the next decision.",
        "Heroes are made by the paths they choose to walk.",
        "In every ending lies the seed of a new beginning.",
        "The strongest magic is the power of choice.",
        "Legends never truly end—they inspire new stories."
    ];
    return Utils.randomChoice(quotes);
}

function continueToNextEpisode() {
    if (!AppState.currentStory) return;
    
    const nextEpisode = AppState.currentEpisode + 1;
    if (nextEpisode <= 10) {
        startEnhancedEpisode(nextEpisode);
    }
}

function completeEnhancedStory() {
    if (!AppState.currentStory) return;
    
    // Create epic story completion effect
    Utils.createCinematicEffect('story-complete');
    
    showEpicNotification(`🎊 LEGENDARY ACHIEVEMENT: ${AppState.currentStory.title} Complete! 🎊`, 'success', CONFIG.NOTIFICATION_DURATION.long);
    
    // Award bonus experience for story completion
    if (AppState.currentPlayer) {
        AppState.currentPlayer.experience += 1000;
        AppState.currentPlayer.reputation = 'Legendary Hero';
        updatePlayerInfo();
    }
    
    setTimeout(() => {
        renderEnhancedHome();
    }, 3000);
}

function updateEnhancedProgress(percentage) {
    const progressFill = document.getElementById('progressFill');
    const progressPercentage = document.getElementById('progressPercentage');
    const currentChapter = document.getElementById('currentChapter');
    const progressDescription = document.getElementById('progressDescription');
    
    if (progressFill) {
        progressFill.style.width = Math.min(percentage, 100) + '%';
        
        // Add sparkle animation
        const sparkles = progressFill.querySelectorAll('.sparkle');
        sparkles.forEach((sparkle, index) => {
            setTimeout(() => {
                sparkle.style.animation = 'sparkle 1s ease-out forwards';
            }, index * 100);
        });
    }
    
    if (progressPercentage) {
        progressPercentage.textContent = Math.min(percentage, 100) + '%';
    }
    
    if (currentChapter) {
        currentChapter.textContent = Math.ceil(percentage / 10);
    }
    
    if (progressDescription) {
        const descriptions = [
            "Your legend begins...", "The path unfolds...", "Power grows within...", "Challenges mount...", 
            "Destiny calls...", "The climax approaches...", "Epic battles await...", "The end draws near...", 
            "Final trials begin...", "Legend reaches completion..."
        ];
        const descIndex = Math.min(Math.floor(percentage / 10), descriptions.length - 1);
        progressDescription.textContent = descriptions[descIndex];
    }
    
    AppState.progress = percentage;
    localStorage.setItem('sv-progress', percentage.toString());
}

// Atmospheric Effects Setup
function setupAtmosphericEffects() {
    const atmosphericContainer = document.querySelector('.atmospheric-effects');
    if (!atmosphericContainer) return;
    
    // Create floating embers
    setInterval(() => {
        if (Math.random() > 0.7) {
            createFloatingEmber();
        }
    }, 3000);
    
    // Create light ray effects
    setTimeout(() => {
        createLightRays();
    }, 1000);
}

function createFloatingEmber() {
    const container = document.querySelector('.floating-embers');
    if (!container) return;
    
    const ember = document.createElement('div');
    ember.className = 'ember';
    ember.style.left = Math.random() * 100 + '%';
    ember.style.animationDuration = (8 + Math.random() * 4) + 's';
    ember.style.animationDelay = Math.random() * 2 + 's';
    
    container.appendChild(ember);
    
    setTimeout(() => ember.remove(), 12000);
}

function createLightRays() {
    const container = document.querySelector('.light-rays');
    if (!container) return;
    
    for (let i = 0; i < 5; i++) {
        const ray = document.createElement('div');
        ray.className = 'light-ray';
        ray.style.left = Math.random() * 100 + '%';
        ray.style.animationDelay = i * 0.5 + 's';
        container.appendChild(ray);
    }
}

// Enhanced data loading and saving
function loadEnhancedSavedData() {
    try {
        const savedPlayer = localStorage.getItem('sv-player');
        if (savedPlayer) {
            AppState.currentPlayer = JSON.parse(savedPlayer);
            updatePlayerInfo();
        }
        
        const savedProgress = localStorage.getItem('sv-progress');
        if (savedProgress) {
            AppState.progress = parseInt(savedProgress) || 0;
            updateEnhancedProgress(AppState.progress);
        }
        
        const savedIntensity = localStorage.getItem('sv-intensity');
        if (savedIntensity) {
            AppState.intensity = savedIntensity;
        }
        
        const savedGameData = localStorage.getItem('sv-gamedata');
        if (savedGameData) {
            AppState.gameData = JSON.parse(savedGameData);
        }
        
        const savedKarma = localStorage.getItem('sv-karma');
        if (savedKarma) {
            AppState.karma = parseInt(savedKarma) || 0;
        }
        
        console.log('🎮 Enhanced saved data loaded successfully');
    } catch (error) {
        console.error('⚠️ Error loading enhanced saved data:', error);
    }
}

function saveGameData() {
    try {
        if (AppState.currentPlayer) {
            localStorage.setItem('sv-player', JSON.stringify(AppState.currentPlayer));
        }
        
        localStorage.setItem('sv-progress', AppState.progress.toString());
        localStorage.setItem('sv-intensity', AppState.intensity);
        localStorage.setItem('sv-gamedata', JSON.stringify(AppState.gameData));
        localStorage.setItem('sv-karma', AppState.karma.toString());
        
        // Save individual story progress
        Object.keys(STORIES).forEach(genreId => {
            const story = STORIES[genreId];
            localStorage.setItem(`sv-progress-${genreId}`, story.progress.toString());
        });
        
        showEnhancedSaveIndicator();
        console.log('💾 Enhanced game data saved');
    } catch (error) {
        console.error('⚠️ Error saving enhanced game data:', error);
        showEpicNotification('Failed to save your legend', 'error');
    }
}

function showEnhancedSaveIndicator() {
    const indicator = document.getElementById('saveIndicator');
    if (indicator) {
        indicator.classList.add('show');
        
        // Add sparkle effect
        setTimeout(() => {
            indicator.querySelector('.save-glow').style.animation = 'saveGlow 2s ease-out forwards';
        }, 100);
        
        setTimeout(() => {
            indicator.classList.remove('show');
        }, 3000);
    }
}

// Achievement System
function initializeAchievementSystem() {
    AppState.achievements = JSON.parse(localStorage.getItem('sv-achievements') || '[]');
    console.log('🏆 Achievement system initialized');
}

function unlockAchievement(achievementId, title, description) {
    if (AppState.achievements.includes(achievementId)) return;
    
    AppState.achievements.push(achievementId);
    localStorage.setItem('sv-achievements', JSON.stringify(AppState.achievements));
    
    showEpicNotification(`🏆 ACHIEVEMENT UNLOCKED: ${title}`, 'success', CONFIG.NOTIFICATION_DURATION.long);
    
    // Create achievement popup
    createAchievementPopup(title, description);
}

function createAchievementPopup(title, description) {
    const popup = document.createElement('div');
    popup.className = 'achievement-popup';
    popup.innerHTML = `
        <div class="achievement-content">
            <div class="achievement-icon">🏆</div>
            <div class="achievement-text">
                <div class="achievement-title">${title}</div>
                <div class="achievement-desc">${description}</div>
            </div>
        </div>
        <div class="achievement-glow"></div>
    `;
    
    document.body.appendChild(popup);
    
    setTimeout(() => popup.classList.add('show'), 100);
    setTimeout(() => {
        popup.classList.remove('show');
        setTimeout(() => popup.remove(), 500);
    }, 5000);
}

// Epic entrance animations
function triggerEpicEntranceAnimations() {
    const elements = document.querySelectorAll('.enhanced-home-wrap > *');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px) scale(0.9)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0) scale(1)';
        }, index * 150 + 300);
    });
    
    // Trigger floating runes animation
    setTimeout(() => {
        const runes = document.querySelectorAll('.rune');
        runes.forEach((rune, index) => {
            setTimeout(() => {
                rune.style.animation = `floatRune 4s ease-in-out infinite ${index * 0.5}s`;
            }, index * 200);
        });
    }, 1000);
}

// Epic welcome message
function showEpicWelcomeMessage() {
    const playerName = AppState.currentPlayer?.name;
    let message;
    
    if (playerName && playerName !== 'Guest') {
        const level = AppState.currentPlayer?.level || 1;
        const reputation = AppState.currentPlayer?.reputation || 'Adventurer';
        message = `Welcome back, ${reputation} ${playerName}! Your legend continues at level ${level}.`;
    } else {
        message = '🌟 Welcome to Storyverse! Your legendary adventure begins here.';
    }
    
    setTimeout(() => {
        showEpicNotification(message, 'success', CONFIG.NOTIFICATION_DURATION.long);
    }, 1500);
}

// Epic error message
function showEpicErrorMessage(message) {
    showEpicNotification(`💥 ${message}`, 'error', CONFIG.NOTIFICATION_DURATION.long);
}

// Auto-save functionality
function startAutoSave() {
    setInterval(() => {
        if (AppState.currentPlayer) {
            saveGameData();
        }
    }, CONFIG.AUTO_SAVE_INTERVAL);
}

// Utility function to get completed episodes
function getCompletedEpisodes(story) {
    return Math.floor(story.progress / 10);
}

// Window event listeners
window.addEventListener('beforeunload', () => {
    saveGameData();
});

window.addEventListener('online', () => {
    showEpicNotification('⚡ Connection restored to the realm', 'success', CONFIG.NOTIFICATION_DURATION.short);
});

window.addEventListener('offline', () => {
    showEpicNotification('🌙 Offline mode - Your legend will be preserved locally', 'warning', CONFIG.NOTIFICATION_DURATION.normal);
});

// Expose global functions for HTML onclick handlers
window.continueToNextEpisode = continueToNextEpisode;
window.completeEnhancedStory = completeEnhancedStory;
window.renderEnhancedHome = renderEnhancedHome;
window.renderEnhancedStoryView = renderEnhancedStoryView;

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        AppState,
        CONFIG,
        STORIES,
        Utils
    };
}

console.log(`🎮✨ Epic Storyverse ${CONFIG.VERSION} loaded successfully! Your legend awaits! ⚔️🏆`);