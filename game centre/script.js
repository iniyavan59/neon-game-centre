// ==== GAME DATA ====
const games = [
  { id: 1, name: "PlayStation 5", price: 15, players: "1-4", image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=300&fit=crop", desc: "Latest PS5 titles & 4K gaming" },
  { id: 2, name: "Flight Simulator", price: 22, players: "1-2", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=300&fit=crop", desc: "Realistic cockpit with yoke & pedals" },
  { id: 3, name: "Racing Simulator", price: 18, players: "1-2", image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=400&h=300&fit=crop", desc: "Pro racing rigs with force feedback" },
  { id: 4, name: "Retro Arcade", price: 10, players: "1-2", image: "https://images.unsplash.com/photo-1511882150382-421056c89033?w=400&h=300&fit=crop", desc: "Classic arcade cabinets & pinball" },
  { id: 5, name: "Xbox Series X", price: 15, players: "1-4", image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400&h=300&fit=crop", desc: "Next-gen Xbox gaming station" },
  { id: 6, name: "Pool Table", price: 12, players: "2-4", image: "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=400&h=300&fit=crop", desc: "Professional pool tables" },
  { id: 7, name: "PC Gaming Rig", price: 14, players: "1", image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400&h=300&fit=crop", desc: "High-end PC with RTX graphics" },
  { id: 8, name: "Nintendo Switch", price: 12, players: "1-4", image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&h=300&fit=crop", desc: "Family-friendly multiplayer fun" },
];

// ==== STATE ====
let bookings = JSON.parse(localStorage.getItem('neonBookings')) || [];
let currentGameId = null;

// ==== PAGE NAVIGATION ====
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  document.querySelector(`[data-page="${pageId}"]`).classList.add('active');
  
  if (pageId === 'games') renderGames();
  if (pageId === 'booking') renderBookings();
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => showPage(btn.dataset.page));
});

// ==== RENDER GAMES ====
function renderGameCard(game, showBook = true) {
  return `
    <div class="game-card">
      <img src="${game.image}" alt="${game.name}" loading="lazy" 
           onerror="this.src='https://via.placeholder.com/400x300/12121f/00d4ff?text=${encodeURIComponent(game.name)}'" />
      <div class="game-card-body">
        <h3>${game.name}</h3>
        <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:0.75rem">${game.desc}</p>
        <div class="game-meta"><span>👥 ${game.players}</span><span class="price">$${game.price}/hr</span></div>
        ${showBook? `<button class="btn btn-primary" style="width:100%;padding:0.6rem" onclick="bookGame(${game.id})">Book Now</button>` : ''}
      </div>
    </div>`;
}

function renderGames() {
  document.getElementById('gamesGrid').innerHTML = games.map(g => renderGameCard(g)).join('');
}

// ==== BOOKING ====
function bookGame(id) {
  currentGameId = id;
  const game = games.find(g => g.id === id);
  document.getElementById('modalGameName').textContent = `Book: ${game.name}`;
  document.getElementById('bookingModal').style.display = 'block';
  
  // Set default date to today
  document.getElementById('bookDate').valueAsDate = new Date();
}

function closeModal() {
  document.getElementById('bookingModal').style.display = 'none';
}

function confirmBooking() {
  const date = document.getElementById('bookDate').value;
  const time = document.getElementById('bookTime').value;
  const hours = document.getElementById('bookHours').value;
  
  if (!date || !time || !hours) {
    alert('Please fill all fields');
    return;
  }
  
  const game = games.find(g => g.id === currentGameId);
  bookings.push({
    id: Date.now(),
    gameId: currentGameId,
    gameName: game.name,
    date, time, hours,
    total: game.price * hours
  });
  
  localStorage.setItem('neonBookings', JSON.stringify(bookings));
  closeModal();
  showPage('booking');
}

function renderBookings() {
  const list = document.getElementById('bookingsList');
  if (bookings.length === 0) {
    list.innerHTML = '<p style="text-align:center;color:var(--text-muted)">No bookings yet. Go book a game!</p>';
    return;
  }
  
  list.innerHTML = bookings.map(b => `
    <div class="booking-item">
      <div>
        <strong>${b.gameName}</strong><br>
        <span style="color:var(--text-muted)">${b.date} at ${b.time} • ${b.hours}h</span>
      </div>
      <div style="text-align:right">
        <div class="price">$${b.total}</div>
        <button class="btn" style="background:#ff4757;color:#fff;padding:0.3rem 0.8rem;margin-top:0.5rem" onclick="cancelBooking(${b.id})">Cancel</button>
      </div>
    </div>
  `).join('');
}

function cancelBooking(id) {
  bookings = bookings.filter(b => b.id !== id);
  localStorage.setItem('neonBookings', JSON.stringify(bookings));
  renderBookings();
}

// Close modal when clicking outside
window.onclick = function(e) {
  if (e.target === document.getElementById('bookingModal')) closeModal();
}

// ==== INIT ====
renderGames();