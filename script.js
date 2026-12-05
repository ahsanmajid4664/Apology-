// 1. Background Floating Emojis
const bgContainer = document.getElementById('emoji-bg');
const bgEmojis = ['🤧', '😝', '😂', '😁', '🤍'];

function createBgEmoji() {
  const span = document.createElement('span');
  span.classList.add('floating-emoji');
  span.innerText = bgEmojis[Math.floor(Math.random() * bgEmojis.length)];
  span.style.left = Math.random() * 100 + 'vw';
  span.style.fontSize = (Math.random() * 16 + 20) + 'px';
  span.style.animationDuration = (Math.random() * 5 + 5) + 's';
  bgContainer.appendChild(span);

  setTimeout(() => span.remove(), 10000);
}

setInterval(createBgEmoji, 450);

// 2. Open Envelope Function
function openLetter() {
  const envelopeStage = document.getElementById('envelope-stage');
  const letterStage = document.getElementById('letter-stage');

  envelopeStage.style.opacity = '0';
  envelopeStage.style.transform = 'scale(0.85)';

  setTimeout(() => {
    envelopeStage.classList.add('hidden');
    letterStage.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 350);
}

// 3. Ameen Button Click -> Shows 🤍🥳 Blast
function sayAmeen() {
  const ameenBtn = document.getElementById('ameen-btn');
  const ameenReply = document.getElementById('ameen-reply');

  ameenBtn.innerText = "Ameen Said! 🤍🥳";
  ameenBtn.style.background = "linear-gradient(135deg, #6c5ce7, #a29bfe)";
  ameenReply.classList.remove('hidden');

  launchParticles(['🤍', '🥳'], 45);
}

// 4. 10-Click Trap on "No" Button
let noCount = 0;

const noMessages = [
  "1. Arey sach mein nahi? 🤧",
  "2. Bimar bestie itna gussa nahi karte! 😂",
  "3. Galti se dab gaya hoga, phir socho 😝",
  "4. Dekho 'Maaf Kiya' wala button bada ho raha hai 😁",
  "5. Yeh button kharab hai, green wala dabao 😂",
  "6. Dua bhi di hai yaar, ab toh maan jao 🤧",
  "7. Bas 3 clicks aur, phir yeh button mera ho jayega 😝",
  "8. Warning: 'No' option expire hone wala hai 😂",
  "9. Aakhri chance hai, green button daba do 😁",
  "10. Lo bhai, ab 'No' ka option hi khatam! 😝😂"
];

function handleNoClick() {
  const noBtn = document.getElementById('no-btn');
  const yesBtn = document.getElementById('yes-btn');
  const counterText = document.getElementById('counter-text');
  const card = document.querySelector('.letter-card');

  card.classList.remove('shake');
  void card.offsetWidth;
  card.classList.add('shake');

  if (noCount < 9) {
    noBtn.innerText = noMessages[noCount];
    noCount++;

    // Smoothly grow Yes button without breaking mobile layout
    const yesScale = Math.min(1.35, 1 + (noCount * 0.04));
    yesBtn.style.transform = `scale(${yesScale})`;

    counterText.innerText = `Auto-forgive hone mein baqi clicks: ${10 - noCount} 😝`;
  } else {
    noBtn.innerText = "Chalo Maaf Kiya! 😂😁";
    noBtn.style.background = "linear-gradient(135deg, #00b894, #00cec9)";
    counterText.innerText = "10/10 Complete! Ab koi bahana nahi chalega 😝😂";
    noBtn.onclick = forgiveMe;

    setTimeout(forgiveMe, 800);
  }
}

// 5. Forgive Celebration
function forgiveMe() {
  document.getElementById('action-area').classList.add('hidden');
  document.getElementById('counter-text').classList.add('hidden');
  document.getElementById('celebration').classList.remove('hidden');

  launchParticles(['🤧', '😝', '😂', '😁', '🥳', '🤍'], 65);
}

// Reusable Emoji Shower Function
function launchParticles(emojiList, count) {
  for (let i = 0; i < count; i++) {
    const item = document.createElement('div');
    item.classList.add('burst-item');
    item.innerText = emojiList[Math.floor(Math.random() * emojiList.length)];
    item.style.left = Math.random() * 100 + 'vw';
    item.style.animationDuration = (Math.random() * 2 + 1.8) + 's';
    document.body.appendChild(item);

    setTimeout(() => item.remove(), 4000);
  }
}
