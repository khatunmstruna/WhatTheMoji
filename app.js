// app.js

// State
let allEmojis = [];
let filteredEmojis = [];
let currentIndex = 0;
const chunk_size = 350; // How many to render at once
let currentCategory = 'All';
let searchQuery = '';
let selectedEmoji = null;

// Audio Configuration (Howler.js) - DISABLED
// Using placeholder sounds or simple beeps from unpkg/jsdelivr just to demonstrate functionality
/*
const sounds = {
    smile: new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'] }), // gentle chime
    bounce: new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'] }), // pop
    spin: new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2574/2574-preview.mp3'] }), // slide/spin
    burst: new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2573/2573-preview.mp3'] }), // sparkle
    wave: new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2570/2570-preview.mp3'] }), // swoosh
    copy: new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2584/2584-preview.mp3'] }), // success blip
};
*/

// DOM Elements
const emojiGrid = document.getElementById('emoji-grid');
const loadingState = document.getElementById('loading-state');
const loadMoreTrigger = document.getElementById('load-more-trigger');
const totalCountEl = document.getElementById('total-count');

const searchInput = document.getElementById('search-input');
const clearSearchBtn = document.getElementById('clear-search');
const categorySelect = document.getElementById('category-select');


// Modal Elements
const modal = document.getElementById('emoji-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalHeroEmoji = document.getElementById('modal-hero-emoji');
const modalName = document.getElementById('modal-name');
const modalCategory = document.getElementById('modal-category');
const modalExplanation = document.getElementById('modal-explanation');
const modalUsage = document.getElementById('modal-usage');
const modalExample = document.getElementById('modal-example');
const modalRelated = document.getElementById('modal-related');
const copyBtn = document.getElementById('copy-btn');
const toast = document.getElementById('toast');

// --- Initialization ---
let checkCtx = null;
let unsupportedData = null;

// Checks if an emoji renders correctly on the user's OS/Browser combination
function isEmojiSupported(unicode) {
    if (!checkCtx) {
        const canvas = document.createElement('canvas');
        canvas.width = 25;
        canvas.height = 25;
        checkCtx = canvas.getContext('2d', { willReadFrequently: true });
        checkCtx.textBaseline = 'top';
        checkCtx.font = '20px Arial';
        checkCtx.fillText('\uFFFF', 0, 0); // known unsupported character
        unsupportedData = checkCtx.getImageData(0, 0, 25, 25).data.toString();
    }

    checkCtx.clearRect(0, 0, 25, 25);
    checkCtx.fillText(unicode, 0, 0);
    const emojiData = checkCtx.getImageData(0, 0, 25, 25).data.toString();

    return emojiData !== unsupportedData;
}

async function initApp() {
    console.log("Starting app initialization...");
    console.log("EMOJI_DATA defined:", typeof EMOJI_DATA !== 'undefined');
    
    try {
        if (typeof EMOJI_DATA === 'undefined') {
            throw new Error("Could not load EMOJI_DATA from emojis.js");
        }

        console.log("EMOJI_DATA length:", EMOJI_DATA.length);
        console.log("First emoji:", EMOJI_DATA[0]);

        // Filter out emojis that render as tofu/squares and flags
        allEmojis = EMOJI_DATA.filter(e => isEmojiSupported(e.unicode) && !e.name.toLowerCase().includes('flag'));
        filteredEmojis = [...allEmojis];

        totalCountEl.textContent = allEmojis.length.toLocaleString();

        loadingState.style.display = 'none';

        // Setup initial render and observers
        renderChunk();
        setupObserver();

        // Setup resize observer for redrawing lines
        window.addEventListener('resize', drawConnectingLines);

    } catch (error) {
        console.error("Initialization Error:", error);
        loadingState.innerHTML = '❌ Failed to load emoji data. <br> Please ensure emojis.js exists and is loaded properly.';
    }
}

// --- Rendering Logic ---
function createEmojiCard(emojiObj) {
    const card = document.createElement('div');
    card.className = 'emoji-card';
    card.innerHTML = `<div class="card-emoji">${emojiObj.unicode}</div>`;

    card.addEventListener('click', () => openModal(emojiObj));
    return card;
}

function renderChunk() {
    const fragment = document.createDocumentFragment();
    const end = Math.min(currentIndex + chunk_size, filteredEmojis.length);

    for (let i = currentIndex; i < end; i++) {
        fragment.appendChild(createEmojiCard(filteredEmojis[i]));
    }

    emojiGrid.appendChild(fragment);
    currentIndex = end;

    // Hide trigger if we reached the end
    if (currentIndex >= filteredEmojis.length) {
        loadMoreTrigger.style.display = 'none';
    } else {
        loadMoreTrigger.style.display = 'block';
    }

    // Draw lines after render
    // setTimeout(drawConnectingLines, 50);
}

// Intersection Observer for Infinite Scroll
function setupObserver() {
    const scrollBox = document.querySelector('.emoji-scroll-box');
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && currentIndex < filteredEmojis.length) {
            renderChunk();
        }
    }, {
        root: scrollBox,
        rootMargin: '200px'
    });

    observer.observe(loadMoreTrigger);
}

// --- Filtering Logic ---
function applyFilters() {
    filteredEmojis = allEmojis.filter(emojiObj => {
        const matchCategory = currentCategory === 'All' || emojiObj.category === currentCategory;
        const matchSearch = emojiObj.unicode.includes(searchQuery);
        return matchCategory && matchSearch;
    });

    // Reset Grid
    emojiGrid.innerHTML = '';
    currentIndex = 0;

    if (filteredEmojis.length === 0) {
        emojiGrid.innerHTML = '<div style="grid-column: 1/-1; text-align:center; padding: 40px; color: var(--text-muted);">No emojis found matching your criteria. Try another search! 🕵️</div>';
        loadMoreTrigger.style.display = 'none';
    } else {
        renderChunk();
    }
}

// --- Event Listeners: Search & Filters ---
searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    clearSearchBtn.classList.toggle('hidden', searchQuery === '');
    applyFilters();
});

clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    clearSearchBtn.classList.add('hidden');
    applyFilters();
});

categorySelect.addEventListener('change', (e) => {
    currentCategory = e.target.value;
    applyFilters();
});

// --- Theme System ---
const themeSwatches = document.querySelectorAll('.theme-swatch');

function setTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('emoji-theme', theme);

    // Update active swatch
    themeSwatches.forEach(swatch => {
        swatch.classList.toggle('active', swatch.getAttribute('data-theme') === theme);
    });
}

themeSwatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
        setTheme(swatch.getAttribute('data-theme'));
    });
});

// Restore Theme
const savedTheme = localStorage.getItem('emoji-theme') || 'default';
setTheme(savedTheme);

// --- Connecting Lines ---
function drawConnectingLines() {
    // Remove existing SVG container if any
    let svg = document.getElementById('connecting-lines');
    if (svg) svg.remove();

    const cards = document.querySelectorAll('.emoji-card');
    if (cards.length < 2) return;

    // Create SVG namespace
    const ns = "http://www.w3.org/2000/svg";
    svg = document.createElementNS(ns, "svg");
    svg.id = "connecting-lines";

    // Position SVG to cover the grid exactly
    const gridRect = emojiGrid.getBoundingClientRect();

    // Need to account for scrolling and absolute positioning relative to body/parent
    svg.style.position = 'absolute';
    svg.style.top = `${emojiGrid.offsetTop}px`;
    svg.style.left = `${emojiGrid.offsetLeft}px`;
    svg.style.width = `${emojiGrid.offsetWidth}px`;
    svg.style.height = `${emojiGrid.offsetHeight}px`;
    svg.style.pointerEvents = 'none'; // Click through to cards
    svg.style.zIndex = '1';

    // Get positions relative to the grid
    const getCenter = (el) => {
        const rect = el.getBoundingClientRect();
        return {
            x: el.offsetLeft + el.offsetWidth / 2,
            y: el.offsetTop + el.offsetHeight / 2
        };
    };

    // Draw paths between consecutive cards
    for (let i = 0; i < cards.length - 1; i++) {
        const p1 = getCenter(cards[i]);
        const p2 = getCenter(cards[i + 1]);

        // Create a gentle curved path
        const path = document.createElementNS(ns, "path");
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;

        // Control points for bezier curve based on distance
        const cx = p1.x + dx * 0.5;
        const cy1 = p1.y + dy * 0.1;
        const cy2 = p2.y - dy * 0.1;

        const d = `M ${p1.x} ${p1.y} C ${cx} ${cy1}, ${cx} ${cy2}, ${p2.x} ${p2.y}`;
        path.setAttribute("d", d);
        path.setAttribute("stroke", "rgba(255, 255, 255, 0.15)");
        path.setAttribute("stroke-width", "2");
        path.setAttribute("fill", "none");
        path.setAttribute("stroke-dasharray", "5,5"); // Dashed line effect

        svg.appendChild(path);
    }

    // Append to grid container or a wrapper
    emojiGrid.parentElement.style.position = 'relative'; // ensure parent is positioning context
    emojiGrid.parentElement.appendChild(svg);
}

// --- Modal & Interactions ---
function getAnimationClass(category) {
    switch (category) {
        case 'Emotions': return 'anim-smile';
        case 'Animals': return 'anim-bounce';
        case 'Food': return 'anim-spin';
        case 'Symbols': return 'anim-burst';
        case 'Objects': return 'anim-wave';
        case 'Travel': return 'anim-drive';
        case 'Activities': return 'anim-burst';
        default: return 'anim-burst';
    }
}

function playSound(category) {
    // Sound disabled
    /*
    if (window.innerWidth < 768) return; // Optional: disable sound on mobile to prevent annoyance

    switch (category) {
        case 'Emotions': sounds.smile.play(); break;
        case 'Animals': sounds.bounce.play(); break;
        case 'Food': sounds.spin.play(); break;
        case 'Symbols': sounds.burst.play(); break;
        case 'Objects': sounds.wave.play(); break;
        default: sounds.burst.play(); break;
    }
    */
}

function openModal(emojiObj) {
    selectedEmoji = emojiObj;

    // Populate Data
    modalHeroEmoji.textContent = emojiObj.unicode;
    modalName.textContent = emojiObj.name;
    modalCategory.textContent = emojiObj.category;
    modalCategory.className = `category-badge cat-${emojiObj.category}`;
    modalExplanation.textContent = emojiObj.explanation;
    modalUsage.textContent = emojiObj.usage;
    modalExample.textContent = emojiObj.example || '';

    // Populate Related
    modalRelated.innerHTML = '';
    if (emojiObj.related && emojiObj.related.length > 0) {
        emojiObj.related.forEach(relUnicode => {
            const relBtn = document.createElement('button');
            relBtn.className = 'related-emoji-btn';
            relBtn.textContent = relUnicode;
            relBtn.title = "View Emoji";
            // Simple click handler to transition to the related emoji
            relBtn.onclick = () => {
                const target = allEmojis.find(e => e.unicode === relUnicode);
                if (target) {
                    modalHeroEmoji.classList.remove(getAnimationClass(selectedEmoji.category)); // clear previous animation
                    openModal(target); // re-open with new data
                }
            };
            modalRelated.appendChild(relBtn);
        });
    } else {
        modalRelated.innerHTML = '<span style="color:var(--text-muted); font-size:rem;">No direct related emojis found.</span>';
    }

    // Trigger Animations & Sound
    modalHeroEmoji.className = 'hero-emoji'; // reset
    // Force reflow
    void modalHeroEmoji.offsetWidth;
    const animClass = getAnimationClass(emojiObj.category);
    modalHeroEmoji.classList.add(animClass);
    playSound(emojiObj.category);

    // Show Modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // stop background scrolling
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

closeModalBtn.addEventListener('click', closeModal);

// Close on background click
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// ESC key to close
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// --- Clipboard & Haptics ---
copyBtn.addEventListener('click', () => {
    if (!selectedEmoji) return;

    const copyText = selectedEmoji.unicode;
    const successFn = () => {
        showToast(`Copied ${selectedEmoji.unicode} to clipboard! ✨`);
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
    };
    
    const errFn = (err) => {
        console.error('Failed to copy: ', err);
        showToast('Failed to copy. 😢');
    };

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(copyText).then(successFn).catch(errFn);
    } else {
        const textArea = document.createElement("textarea");
        textArea.value = copyText;
        textArea.style.position = "absolute";
        textArea.style.left = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            successFn();
        } catch (err) {
            errFn(err);
        }
        document.body.removeChild(textArea);
    }
});

function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');

    // remove previous timeout if exists
    if (window.toastTimeout) clearTimeout(window.toastTimeout);

    window.toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Start
initApp();
