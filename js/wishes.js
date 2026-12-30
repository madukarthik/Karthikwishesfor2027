// Read the visitor's details and display the matching message safely.
const params = new URLSearchParams(window.location.search);
const name = (params.get('name') || '').trim().slice(0, 60);
const relation = params.get('relation');
if (!name || !Object.prototype.hasOwnProperty.call(messages, relation)) {
  window.location.replace('index.html');
} else {
  // Parents see the relation as the greeting; everyone else sees their name.
  const parentTitles = { 'Daddy 👨‍👩‍👧': 'Daddy', 'Mummy 👨‍👩‍👧': 'Mummy' , 'Thamudu 👬':'Thamudu' , 'Chinnu 👬':'Chinnu' };
  document.getElementById('greeting-name').textContent = (parentTitles[relation] || name) + '!';
  document.getElementById('message').textContent = messages[relation](name);
}

// Create the twinkling background.
const sky = document.getElementById('sky');
for (let i = 0; i < 65; i++) {
  const star = document.createElement('span');
  star.className = 'star';
  star.textContent = i % 4 === 0 ? '✦' : '·';
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 100 + '%';
  star.style.animationDelay = Math.random() * 3 + 's';
  sky.appendChild(star);
}

// Create six bursts of golden fireworks.
function fireworks() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let burst = 0; burst < 6; burst++) {
    const x = 10 + Math.random() * 80;
    const y = 8 + Math.random() * 70;
    for (let i = 0; i < 32; i++) {
      const spark = document.createElement('span');
      spark.className = 'spark';
      spark.style.left = x + '%';
      spark.style.top = y + '%';
      spark.style.color = ['#f6d88d', '#ffedc6', '#b9c9ff'][burst % 3];
      const angle = i / 32 * Math.PI * 2;
      const radius = 35 + Math.random() * 90;
      spark.style.setProperty('--dx', Math.cos(angle) * radius + 'px');
      spark.style.setProperty('--dy', Math.sin(angle) * radius + 'px');
      spark.style.animationDelay = burst * .24 + 's';
      sky.appendChild(spark);
      spark.addEventListener('animationend', () => spark.remove());
    }
  }
}
document.getElementById('celebrate').addEventListener('click', fireworks);
fireworks();
