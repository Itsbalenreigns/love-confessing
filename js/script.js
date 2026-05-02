function goToStep(stepNumber) {
    // Hide all steps
    for (let i = 1; i <= 5; i++) {
        document.getElementById(`step${i}`).style.display = 'none';
    }
    // Hide celebration
    document.getElementById('celebration').style.display = 'none';
    
    // Show the selected step
    if (stepNumber >= 1 && stepNumber <= 5) {
        document.getElementById(`step${stepNumber}`).style.display = 'block';
        updateProgress(stepNumber);
    }
    
    // Add special effects for final step
    if (stepNumber === 5) {
        setTimeout(() => {
            createConfetti();
            playFinalAnimation();
        }, 300);
    }
}

function updateProgress(stepNumber) {
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    const percentages = [0, 20, 40, 60, 80, 100];
    
    progressBar.style.width = percentages[stepNumber] + '%';
    progressText.textContent = `Step ${stepNumber} of 5`;
}

function createConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#ff6b6b', '#ff9a9e', '#ffa8a8', '#ffd89b', '#ffc0cb', '#ffb3ba'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animation = `confetti-fall ${2 + Math.random() * 2}s linear forwards`;
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        container.appendChild(confetti);
    }
    
    // Clean up confetti after animation
    setTimeout(() => {
        container.innerHTML = '';
    }, 5000);
}

function playFinalAnimation() {
    const finalStep = document.getElementById('step5');
    finalStep.style.animation = 'none';
    setTimeout(() => {
        finalStep.style.animation = 'fadeIn 0.6s ease-in';
    }, 10);
}

function onYes() {
    // Hide the question step
    for (let i = 1; i <= 5; i++) {
        document.getElementById(`step${i}`).style.display = 'none';
    }

    // Show celebration
    document.getElementById('celebration').style.display = 'block';

    // Start the amazing surprise with typing effect - longer, more emotional text
    const celebrationText = "I love you so much! You make me the happiest person alive! Let's celebrate our love and create beautiful memories together! 🎊✨💝";
    typeWriter(celebrationText, 'celebrationText', 50, function() {
        // After first text finishes, add more romantic text
        setTimeout(() => {
            const additionalText = " You are my everything, my love, my best friend, my forever! 💕❤️💖";
            typeWriter(additionalText, 'celebrationText', 60, function() {
                // Add even more emotional text
                setTimeout(() => {
                    const finalText = " Every moment with you is a treasure, every smile from you lights up my world! 🌟💫";
                    typeWriter(finalText, 'celebrationText', 70, function() {
                        // Final burst of celebration
                        createExtraSurpriseBurst();
                        createMixedHeartFireworks();
                    });
                }, 800);
            });
        }, 500);
    });

    // Create massive confetti celebration with hearts and fireworks mixed
    // Start with immediate burst
    createMixedHeartFireworks();

    // Continue with multiple waves of surprises
    let burstCount = 0;
    const maxBursts = 10;

    const burstInterval = setInterval(() => {
        if (burstCount < maxBursts) {
            createMixedHeartFireworks();
            burstCount++;

            // Add extra surprise bursts at certain intervals
            if (burstCount === 3 || burstCount === 6 || burstCount === 9) {
                setTimeout(() => {
                    createExtraSurpriseBurst();
                }, 200);
            }
        } else {
            clearInterval(burstInterval);
            // Final continuous celebration
            setTimeout(() => {
                startContinuousCelebration();
            }, 2000);
        }
    }, 500);
}

function celebrateAndRestart() {
    createConfetti();
    setTimeout(() => {
        goToStep(1);
    }, 1500);
}

// Create floating hearts in background
function createFloatingHearts() {
    const container = document.querySelector('.floating-hearts');
    const hearts = ['💕', '💖', '💗', '💝', '❤️'];
    
    for (let i = 0; i < 10; i++) {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'absolute';
        heart.style.fontSize = Math.random() * 20 + 15 + 'px';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 100 + '%';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
        heart.style.animation = `float ${3 + Math.random() * 4}s ease-in-out infinite`;
        heart.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(heart);
    }
}

// Initialize on page load
window.addEventListener('load', createFloatingHearts);

function typeWriter(text, elementId, speed, callback) {
    const element = document.getElementById(elementId);
    element.innerHTML = '';
    let index = 0;
    
    function type() {
        if (index < text.length) {
            element.innerHTML += text.charAt(index);
            index++;
            setTimeout(type, speed);
        } else {
            // Typing finished, call callback if provided
            if (callback) {
                setTimeout(callback, 1000); // Wait 1 second before callback
            }
        }
    }
    
    type();
}

function createMixedHeartFireworks() {
    const container = document.getElementById('confetti-container');
    const colors = ['#ff6b6b', '#ff9a9e', '#ffa8a8', '#ffd89b', '#ffc0cb', '#ffb3ba', '#ff1493', '#ff69b4'];
    const hearts = ['💕', '💖', '💗', '💝', '❤️', '💓', '💞', '💘'];
    
    // Mix of confetti pieces and hearts
    for (let i = 0; i < 80; i++) {
        const element = document.createElement('div');
        const isHeart = Math.random() > 0.4; // More hearts than confetti
        
        if (isHeart) {
            // Create heart element
            element.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            element.style.fontSize = Math.random() * 40 + 20 + 'px';
            element.style.position = 'fixed';
            element.style.pointerEvents = 'none';
            element.style.left = Math.random() * 100 + '%';
            element.style.top = '-50px';
            element.style.animation = `heart-burst ${2 + Math.random() * 3}s ease-in forwards`;
            element.style.animationDelay = Math.random() * 0.5 + 's';
            element.style.zIndex = 1000;
            element.style.transform = `rotate(${Math.random() * 360}deg)`;
        } else {
            // Create confetti piece
            element.className = 'confetti-piece';
            element.style.left = Math.random() * 100 + '%';
            element.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            element.style.animation = `confetti-burst ${2 + Math.random() * 2}s ease-in forwards`;
            element.style.animationDelay = Math.random() * 0.5 + 's';
            element.style.width = Math.random() * 15 + 5 + 'px';
            element.style.height = element.style.width;
        }
        
        container.appendChild(element);
    }
    
    // Clean up after animation
    setTimeout(() => {
        const elements = container.querySelectorAll('div');
        elements.forEach(el => {
            if (el.textContent.match(/[💕💖💗💝❤️💓💞💘]/) || el.classList.contains('confetti-piece')) {
                el.remove();
            }
        });
    }, 6000);
}

function createExtraSurpriseBurst() {
    const container = document.getElementById('confetti-container');
    const specialEmojis = ['🎉', '✨', '💫', '🌟', '⭐', '🎊', '🎈', '🎆'];
    
    for (let i = 0; i < 30; i++) {
        const element = document.createElement('div');
        element.textContent = specialEmojis[Math.floor(Math.random() * specialEmojis.length)];
        element.style.fontSize = Math.random() * 50 + 30 + 'px';
        element.style.position = 'fixed';
        element.style.pointerEvents = 'none';
        element.style.left = Math.random() * 100 + '%';
        element.style.top = Math.random() * 50 + '%';
        element.style.animation = `surprise-explosion ${1 + Math.random() * 2}s ease-out forwards`;
        element.style.animationDelay = Math.random() * 0.3 + 's';
        element.style.zIndex = 1000;
        element.style.transform = `scale(${Math.random() * 2 + 1})`;
        
        container.appendChild(element);
    }
    
    // Clean up surprise elements
    setTimeout(() => {
        const surpriseElements = container.querySelectorAll('div');
        surpriseElements.forEach(el => {
            if (el.textContent.match(/[🎉✨💫🌟⭐🎊🎈🎆]/)) {
                el.remove();
            }
        });
    }, 3000);
}

function startContinuousCelebration() {
    let continuousCount = 0;
    const maxContinuous = 8;
    
    const continuousInterval = setInterval(() => {
        if (continuousCount < maxContinuous) {
            createMixedHeartFireworks();
            if (continuousCount % 2 === 0) {
                createMagicalSparkles();
            }
            continuousCount++;
        } else {
            clearInterval(continuousInterval);
            // Final magical burst
            setTimeout(() => {
                createExtraSurpriseBurst();
                createMagicalSparkles();
            }, 1000);
        }
    }, 1200);
}

function createMagicalSparkles() {
    const container = document.getElementById('confetti-container');
    const sparkles = ['✨', '💫', '🌟', '⭐', '✦', '✧'];
    
    for (let i = 0; i < 40; i++) {
        const sparkle = document.createElement('div');
        sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
        sparkle.style.fontSize = Math.random() * 30 + 20 + 'px';
        sparkle.style.position = 'fixed';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animation = `sparkle ${1.5 + Math.random() * 2}s ease-in-out infinite`;
        sparkle.style.animationDelay = Math.random() * 1 + 's';
        sparkle.style.zIndex = 1000;
        sparkle.style.opacity = Math.random() * 0.8 + 0.2;
        
        container.appendChild(sparkle);
    }
    
    // Clean up sparkles after animation
    setTimeout(() => {
        const sparkleElements = container.querySelectorAll('div');
        sparkleElements.forEach(el => {
            if (el.textContent.match(/[✨💫🌟⭐✦✧]/)) {
                el.remove();
            }
        });
    }, 4000);
}

function createMagicalSparkles() {
    const container = document.getElementById('confetti-container');
    const sparkles = ['✨', '💫', '🌟', '⭐', '✦', '✧'];

    for (let i = 0; i < 40; i++) {
        const sparkle = document.createElement('div');
        sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
        sparkle.style.fontSize = Math.random() * 30 + 20 + 'px';
        sparkle.style.position = 'fixed';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animation = `sparkle ${1.5 + Math.random() * 2}s ease-in-out infinite`;
        sparkle.style.animationDelay = Math.random() * 1 + 's';
        sparkle.style.zIndex = 1000;
        sparkle.style.opacity = Math.random() * 0.8 + 0.2;

        container.appendChild(sparkle);
    }

    // Clean up sparkles after animation
    setTimeout(() => {
        const sparkleElements = container.querySelectorAll('div');
        sparkleElements.forEach(el => {
            if (el.textContent.match(/[✨💫🌟⭐✦✧]/)) {
                el.remove();
            }
        });
    }, 4000);
}