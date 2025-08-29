const posts = [
  // 🔧 Tech & Design
  { title: "React Tips", category: "Tech", image: "images/react.jpg", description: "Learn React like a pro.", date: "2025-08-01" },
  { title: "Glassmorphism in Real Projects", category: "Tech", image: "images/glassmorphism.jpg", description: "How to use glassmorphism without overdoing it.", date: "2025-08-10" },
  { title: "Color Theory for Devs", category: "Tech", image: "images/colortheory.png", description: "Choosing palettes that pop and feel balanced.", date: "2025-07-28" },
  { title: "JavaScript One-Liners", category: "Tech", image: "images/one-linerjs.png", description: "Tiny snippets that do big things.", date: "2025-08-15" },
  { title: "CSS Grid vs Flexbox", category: "Tech", image: "images/grid-flex.jpg", description: "When to use what, and why.", date: "2025-08-18" },


  // 🌍 Travel
  { title: "Exploring Hunza", category: "Travel", image: "images/hunza.avif", description: "A journey through the mountains.", date: "2025-07-20" },
  { title: "Skardu Diaries", category: "Travel", image: "images/skardu.jpg", description: "Peace, peaks, and pure air.", date: "2025-07-05" },
  { title: "Karachi Street Food Tour", category: "Travel", image: "images/karachistreetfood.png", description: "Spicy, smoky, and unforgettable.", date: "2025-06-25" },
  { title: "Hidden Gems in Murree", category: "Travel", image: "images/muree.jpeg", description: "Beyond Mall Road—quiet escapes.", date: "2025-08-12" },
  { title: "Lahore’s Cultural Heritage", category: "Travel", image: "images/lahoreheritage.jpg", description: "Exploring the heart of Pakistan.", date: "2025-07-15" },

  // 🍽️ Food
  { title: "Best Biryani Spots", category: "Food", image: "images/biryani.jpg", description: "Top places to eat biryani.", date: "2025-06-15" },
  { title: "Chai Spots in Lahore", category: "Food", image: "images/chai.png", description: "Where to sip and chill.", date: "2025-06-10" },
  { title: "Desi Breakfast Goals", category: "Food", image: "images/desi-breakfast.jpg", description: "Halwa puri, nihari, and more.", date: "2025-06-01" },

  // 💡 Inspiration & Lifestyle
  { title: "Why I Build What I Love", category: "Lifestyle", image: "images/build-love.jpg", description: "A creator’s mindset for meaningful work.", date: "2025-08-15" },
  { title: "Internship Lessons I’ll Keep Forever", category: "Lifestyle", image: "images/internship.jpg", description: "Growth, grit, and good design.", date: "2025-07-30" },
  { title: "Morning Rituals That Work", category: "Lifestyle", image: "images/morning.png", description: "Simple habits to start your day right.", date: "2025-08-14" },
  { title: "Minimalist Desk Setup", category: "Lifestyle", image: "images/desk.jpeg", description: "Declutter your workspace, boost your focus.", date: "2025-08-16" },
  { title: "Digital Detox Weekend", category: "Lifestyle", image: "images/detox.jpg", description: "Unplug and recharge—no guilt attached.", date: "2025-08-20" }


];

const postsPerPage = 8;
let currentPage = 1;

function renderPosts() {
  const searchKeyword = document.getElementById("searchInput").value.toLowerCase();
  const selectedCategory = document.getElementById("categoryFilter").value;

  let filtered = posts.filter(post => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchKeyword);
    return matchesCategory && matchesSearch;
  });

  const start = (currentPage - 1) * postsPerPage;
  const paginated = filtered.slice(start, start + postsPerPage);

  const container = document.getElementById("blogContainer");
  container.innerHTML = paginated.map(post => `
    <div class="card">
      <img src="${post.image}" alt="${post.title}" />
      <div class="card-content">
        <h3>${post.title}</h3>
        <p>${post.description}</p>
        <div class="date">${post.date}</div>
      </div>
    </div>
  `).join("");

  document.getElementById("pageIndicator").textContent = `Page ${currentPage}`;
}

document.getElementById("searchInput").addEventListener("input", () => {
  currentPage = 1;
  renderPosts();
});

document.getElementById("categoryFilter").addEventListener("change", () => {
  currentPage = 1;
  renderPosts();
});

document.getElementById("prevBtn").addEventListener("click", () => {
  if (currentPage > 1) currentPage--;
  renderPosts();
});

document.getElementById("nextBtn").addEventListener("click", () => {
  const selectedCategory = document.getElementById("categoryFilter").value;
  const searchKeyword = document.getElementById("searchInput").value.toLowerCase();
  const filtered = posts.filter(post =>
    (selectedCategory === "All" || post.category === selectedCategory) &&
    post.title.toLowerCase().includes(searchKeyword)
  );
  if (currentPage * postsPerPage < filtered.length) currentPage++;
  renderPosts();
});



renderPosts();



