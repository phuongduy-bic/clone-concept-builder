/* ===================================
   AI Product Concept Builder - JS
   =================================== */

// Page Navigation
function navigateToPage(pageNumber) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Show target page
    const targetPage = document.getElementById(`page-${pageNumber}`);
    if (targetPage) {
        targetPage.classList.add('active');

        // Scroll to top
        window.scrollTo(0, 0);

        // Special handling for processing page
        if (pageNumber === 6) {
            startProcessing();
        }
    }
}

// Processing Animation
function startProcessing() {
    const statusMessages = [
        "Analyzing your expertise area...",
        "Mapping audience questions to product structure...",
        "Selecting the best format...",
        "Building your product concept..."
    ];

    let currentStep = 0;
    const statusElement = document.getElementById('processing-status');
    const progressBar = document.getElementById('progress-bar');

    // Update status message and progress
    function updateProgress() {
        if (currentStep < statusMessages.length) {
            statusElement.textContent = statusMessages[currentStep];
            const progress = ((currentStep + 1) / statusMessages.length) * 100;
            progressBar.style.width = `${progress}%`;
            currentStep++;
        } else {
            // Navigate to final page
            setTimeout(() => {
                navigateToPage(7);
            }, 300);
        }
    }

    // Initial update
    updateProgress();

    // Update every 0.75 seconds (3 seconds total)
    const interval = setInterval(() => {
        updateProgress();
        if (currentStep >= statusMessages.length) {
            clearInterval(interval);
        }
    }, 750);
}

// Selectable Cards
document.addEventListener('DOMContentLoaded', () => {
    // Handle selectable cards on page 4 and 5
    const selectableCards = document.querySelectorAll('.selectable-card');

    selectableCards.forEach(card => {
        card.addEventListener('click', function() {
            // Get parent page
            const parentPage = this.closest('.page');
            if (!parentPage) return;

            // Remove selected class from siblings
            const siblings = parentPage.querySelectorAll('.selectable-card');
            siblings.forEach(sibling => sibling.classList.remove('selected'));

            // Add selected class to clicked card
            this.classList.add('selected');
        });
    });

    // Chat input - handle enter key
    const chatInput = document.querySelector('.chat-input');
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }

    // Suggested prompt chips
    const promptChips = document.querySelectorAll('.prompt-chip');
    promptChips.forEach(chip => {
        chip.addEventListener('click', function() {
            const chatInput = document.querySelector('.chat-input');
            if (chatInput) {
                chatInput.value = this.textContent;
                chatInput.focus();
            }
        });
    });
});

// Chat functionality (simulated)
function sendChatMessage() {
    const chatInput = document.querySelector('.chat-input');
    if (!chatInput || !chatInput.value.trim()) return;

    const message = chatInput.value.trim();
    const messagesContainer = document.querySelector('.chat-messages');

    // Create user message
    const userMessage = document.createElement('div');
    userMessage.className = 'chat-message user';
    userMessage.innerHTML = `<p class="paragraph-small">${message}</p>`;
    messagesContainer.appendChild(userMessage);

    // Clear input
    chatInput.value = '';

    // Simulate AI response after 1 second
    setTimeout(() => {
        const assistantMessage = document.createElement('div');
        assistantMessage.className = 'chat-message assistant';
        assistantMessage.innerHTML = `<p class="paragraph-small">I can help you adjust that. Let me update your product concept...</p>`;
        messagesContainer.appendChild(assistantMessage);

        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000);

    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Get current page number
    const activePage = document.querySelector('.page.active');
    if (!activePage) return;

    const currentPageId = activePage.id;
    const currentPageNum = parseInt(currentPageId.split('-')[1]);

    // Arrow key navigation (excluding text inputs)
    if (!e.target.matches('input, textarea')) {
        if (e.key === 'ArrowRight' && currentPageNum < 7) {
            // Next page
            if (currentPageNum === 5) {
                // From page 5, go to processing page
                navigateToPage(6);
            } else if (currentPageNum !== 6) {
                // Skip processing page in manual navigation
                navigateToPage(currentPageNum + 1);
            }
        } else if (e.key === 'ArrowLeft' && currentPageNum > 1 && currentPageNum !== 6) {
            // Previous page (skip processing page)
            navigateToPage(currentPageNum - 1);
        }
    }
});

// Action buttons on Page 7
document.addEventListener('DOMContentLoaded', () => {
    // Build This Product button
    const buildButtons = document.querySelectorAll('button');
    buildButtons.forEach(button => {
        if (button.textContent.includes('Build This Product')) {
            button.addEventListener('click', () => {
                alert('This would redirect to the product builder interface.\n\nIn the full application, you would start building your mini-course with AI-assisted content creation.');
            });
        } else if (button.textContent.includes('Validate First')) {
            button.addEventListener('click', () => {
                alert('This would guide you through validation steps:\n\n1. Share concept with 10 audience members\n2. Get feedback on price and scope\n3. Pre-sell to validate demand\n\nIn the full application, this would open the validation workflow.');
            });
        } else if (button.textContent.includes('Edit Concept')) {
            button.addEventListener('click', () => {
                alert('This would let you manually edit:\n\n• Product title\n• Lessons/sections\n• Price range\n• Scope and boundaries\n\nIn the full application, this would open an inline editor.');
            });
        }
    });
});
