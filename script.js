// Floating hearts
setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'heart';
    const size = Math.floor(Math.random() * 30) + 10;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.background = "hotpink";
    
    const duration = `${Math.random() * 3 + 4}s`;
    heart.style.animation = `love ${duration} linear forwards`;

    document.querySelector('.bg_heart').appendChild(heart);

    setTimeout(() => heart.remove(), 7000);
}, 300);

function startConversation() {
    const name = document.getElementById('herName').value.trim();
    document.getElementById('intro').classList.add('hidden');
    document.getElementById('conversation').classList.remove('hidden');
    document.getElementById('msg1').innerHTML = 
        `i have a question for you ${name ||','}!<br>If love were a color, which one would be us? ❤️💛💖`;

}
// Conversation logic
function selectColor(color, percentage) {
    const name = document.getElementById('herName').value.trim();

    // Custom reactions for each color
    let reaction = "";
    switch (color) {
        case 'Red ❤️':
            reaction = `Aww, our love is always perfect 💕 <br>Our love percentage is: ${percentage}% ❤️<br>Red, pink, purple… no matter the color, my love for you is forever 💖`;
            break;
        case 'Pink 💖':
            reaction = `Aww, you’re my favorite part of the day 🌸<br>Our love percentage is: ${percentage}% 💖 <br>Red, pink, purple… no matter the color, my love for you is forever 💖`;
            break;
        case 'Purple 💜':
            reaction = `Aww, your love feels so special to me 💗! ✨<br>Our love percentage is: ${percentage}% 💜 <br>Red, pink, purple… no matter the color, my love for you is forever 💖`;
            break;
        case 'Orange 🧡':
            reaction = `Aww, maybe a little less but my heart is full ❤️🧡<br>Our love percentage is: ${percentage}% 🧡<br>Red, pink, purple… no matter the color, my love for you is forever 💖`;
            break;
        case 'Yellow 💛':
            reaction = `Yellow is sunshine and happiness—thank you for being my sunshine! ☀️<br>Our love percentage is: ${percentage}% 💛<br>Red, pink, purple… no matter the color, my love for you is forever 💖`;
            break;
        default:
            reaction = `Our love percentage is: ${percentage}% ❤️`;
    }

    document.getElementById('msg1').innerHTML = 
        `You chose: ${color} 🌈<br>${reaction}`;

    document.getElementById('colorOptions').classList.add('hidden');

    // Show ask card after a short delay
    setTimeout(() => {
        document.getElementById('conversation').classList.add('hidden');
        document.getElementById('askCard').classList.remove('hidden');
    }, 7500); // 5.5 seconds delay
 

    // Show ask card after a short delay
    setTimeout(() => {
        document.getElementById('conversation').classList.add('hidden');
        document.getElementById('askCard').classList.remove('hidden');
    }, 5500); // 2.5 seconds delay
}
    // Move to cards after short delay
   


function nextMessage(step) {
    const reply = document.getElementById('reply1').value.trim();
    if (!reply) return alert('🥺');
    if (step === 1) {
        document.getElementById('askMsg').innerHTML = 
            `hehe: "${reply}?" 🌸<br>Even if your answer was no, I’d still say it… because my feelings don’t need permission 😉🌸...<br><button onclick="showCards()">Bata bhi</button>`;
        document.getElementById('reply1').classList.add('hidden');
        document.getElementById('sendBtn').classList.add('hidden'); // Only hide Send button
    }
}

// Add this helper function:
function showCards() {
    document.getElementById('askCard').classList.add('hidden');
    document.getElementById('cards').classList.remove('hidden');
    document.getElementById('name1').innerText = document.getElementById('herName').value.trim();
}

function nextCard(cardNum) {
    const currentCard = document.getElementById(`card${cardNum}`);
    const nextCard = document.getElementById(`card${cardNum + 1}`);
    currentCard.classList.add('hidden');
    if (nextCard) nextCard.classList.remove('hidden');
}