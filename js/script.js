/* ===== DEFAULT POSTS DATA ===== */
const defaultPosts = [
  {
    id:1, title:"Will AI Replace Developers? The 2025 Perspective",
    category:"AI",
    summary:"The rapid rise of large language models raises big questions about the future of software development.",
    content:`<p>Artificial intelligence has advanced at a breathtaking pace over the past few years, and this progress has brought with it a wave of important questions. Large language models in particular have begun to fundamentally change how individuals and organisations approach knowledge work.</p>
<h2>What Can Large Language Models Do?</h2>
<p>Today, models like GPT-4, Claude, and Gemini don't merely hold conversations — they write production code, draft reports, translate languages, compose music, and generate images. This versatility makes them applicable across almost every industry imaginable.</p>
<div class="highlight">💡 <strong>Key Statistic:</strong> Research conducted in 2024 found that over 60% of knowledge workers had integrated AI tools into their daily workflows in some capacity.</div>
<h2>Concerns and Opportunities</h2>
<p>The rapid growth of AI inevitably surfaces critical questions around employment, ethics, and safety. However, history consistently shows that each technological revolution destroys certain jobs while simultaneously creating new professions and opening new opportunities.</p>
<p>The key is to remain prepared for this transformation and to position AI not as a competitor, but as a powerful assistant. The future appears to belong to human-AI collaboration, not replacement.</p>`,
    author:"Alex Turner", emoji:"🤖", date:"April 12, 2025", featured:true
  },
  {
    id:2, title:"CSS Grid vs Flexbox: When to Use Which?",
    category:"Web",
    summary:"The differences between these two powerful CSS layout systems and the right scenarios for each.",
    content:`<p>Modern web development offers two powerful tools for creating layouts: CSS Grid and Flexbox. Both are capable, but they are optimised for different use cases and understanding when to reach for each one is a key skill.</p>
<h2>Flexbox: The One-Axis Champion</h2>
<p>Flexbox is ideal for one-dimensional layouts — meaning it works along either a single row or a single column. It is an excellent choice for navigation bars, horizontally aligned card rows, button groups, and centering elements.</p>
<div class="highlight">✅ <strong>Reach for Flexbox when:</strong> building navbars, card rows, form controls, or centering a single element.</div>
<h2>Grid: Two-Dimensional Power</h2>
<p>CSS Grid provides simultaneous control over both rows and columns. It is the go-to tool for page-level layout, complex component structures, and dashboard designs.</p>
<div class="highlight">✅ <strong>Reach for Grid when:</strong> defining the page skeleton, building galleries, dashboards, or complex form layouts.</div>
<h2>Conclusion</h2>
<p>Professional developers typically use both together: Grid to establish the overall page structure, Flexbox to handle alignment within individual components.</p>`,
    author:"Sarah Mitchell", emoji:"🎨", date:"July 10, 2025", featured:true
  },
  {
    id:3, title:"The Biggest Cybersecurity Threats of 2025",
    category:"Security",
    summary:"From ransomware to deepfakes — the most prominent cyber threat types emerging this year.",
    content:`<p>2025 is shaping up to be a landmark year for cybersecurity. The weaponisation of AI in cyberattacks, combined with the world's ever-growing dependence on digital infrastructure, is making threats more sophisticated than ever before.</p>
<h2>1. AI-Powered Phishing</h2>
<p>Attackers can now use AI to craft highly personalised, convincing phishing emails by analysing a target's writing patterns and publicly available social media data. These messages are far harder to detect than traditional bulk phishing attempts.</p>
<h2>2. Deepfake Fraud</h2>
<p>Audio and video deepfake technology has opened a new dimension in corporate fraud. Several companies have lost millions of dollars to scammers using synthetic voice recordings impersonating senior executives.</p>
<div class="highlight">⚠️ <strong>Stay Safe:</strong> Use a strong password manager, enable two-factor authentication, and always verify links before clicking — regardless of how trustworthy the sender appears.</div>
<h2>How to Stay Protected</h2>
<p>Adopting a zero-trust architecture, running regular security awareness training, and investing in proactive threat hunting can significantly reduce an organisation's exposure to these emerging threats.</p>`,
    author:"Marcus Chen", emoji:"🔐", date:"June 8, 2025", featured:false
  },
  {
    id:4, title:"Apple M4 Chip: The Hidden Secret Inside",
    category:"Hardware",
    summary:"M4's AI accelerator and why it changes the rules of on-device computing.",
    content:`<p>Apple's M4 chip doesn't just outperform its competitors in benchmarks — when it comes to AI workloads specifically, it operates in an entirely different class of its own.</p>
<h2>Neural Engine: The Invisible Motor</h2>
<p>The M4's Neural Engine, rated at 38 TOPS (Trillion Operations Per Second), can run AI models directly on the device without sacrificing battery life. This means local AI inference — no cloud connection required.</p>
<div class="highlight">📊 <strong>M4 vs Competitors:</strong> In Geekbench ML benchmarks, the Apple M4 outperforms the Qualcomm Snapdragon X Elite by approximately 40%.</div>
<h2>What Does This Mean for the Future?</h2>
<p>This leap in chip architecture is opening the door to what the industry calls "Edge AI" — artificial intelligence that runs entirely on the device. In the near future, we will see laptops and phones capable of running large language models without ever sending data to a server.</p>`,
    author:"Jordan Lee", emoji:"💻", date:"April 5, 2026", featured:false
  },
  {
    id:5, title:"JavaScript async/await: The Complete Guide",
    category:"Web",
    summary:"Transitioning from Promises to async/await and how to avoid the most common pitfalls.",
    content:`<p>Asynchronous JavaScript forms the backbone of modern web development. The journey from callbacks to Promises, and then from Promises to async/await, has made code both more readable and far more maintainable.</p>
<h2>Why async/await?</h2>
<p>async/await allows you to write Promise-based code so that it appears synchronous. It eliminates callback hell and lets your code read naturally from left to right, top to bottom.</p>
<div class="highlight">💡 <strong>Golden Rule:</strong> Always wrap await calls inside a try/catch block. Without it, any rejected Promise will result in an unhandled rejection error that is difficult to trace.</div>
<h2>Parallel Requests with Promise.all</h2>
<p>When you have multiple independent asynchronous operations, use Promise.all to run them in parallel rather than sequentially. This can dramatically reduce total wait time — often by a factor equal to the number of parallel requests.</p>`,
    author:"Emily Watson", emoji:"⚡", date:"April 3, 2025", featured:false
  },
  {
    id: 6, 
    title: "The Power of Community-Driven Architecture",
    category: "Community",
    summary: "How sharing Clean Architecture patterns within our developer community is raising the bar for everyone.",
    content: `<p>Architecture isn't just about code; it's about communication. In our growing community, the 'spaghetti code' trap is the common enemy we fight together. Clean Architecture has emerged as our shared language for building maintainable systems.</p>
<h2>Shared Knowledge: The Core Principle</h2>
<p>The beauty of a community-driven approach is decoupling. By following Clean Architecture, our teams can switch between projects seamlessly. Whether we use SQL Server or MongoDB, the business rules remain a shared truth that everyone understands.</p>
<div class="highlight">🤝 <strong>Community Tip:</strong> Don't keep your patterns a secret. When you keep your Domain layer at the center, you make it easier for a fellow developer to contribute to your project.</div>
<h2>Learning from Each Other</h2>
<p>By isolating logic from the infrastructure, we've made our codebases more readable for peer reviews. In 2026, the speed of our collective growth is tied directly to how well we document and share these architectural boundaries.</p>`,
    author: "Hasan Aras", 
    emoji: "👥", 
    date: "April 18, 2026", 
    featured: true
  }
];

/* ===== LOCAL STORAGE HELPERS ===== */
function getPosts() {
  const user = localStorage.getItem('techblog_posts');
  return [...defaultPosts, ...(user ? JSON.parse(user) : [])];
}
function getUserPosts() {
  const u = localStorage.getItem('techblog_posts');
  return u ? JSON.parse(u) : [];
}
function savePosts(p) { localStorage.setItem('techblog_posts', JSON.stringify(p)); }

/* ===== PAGE NAVIGATION ===== */
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  document.getElementById('page-' + name)?.classList.add('active');
  document.getElementById('nav-' + name)?.classList.add('active');
  if (name === 'home')  renderHome();
  if (name === 'blog')  renderBlog();
  if (name === 'admin') renderAdmin();
  window.scrollTo({ top:0, behavior:'smooth' });
}

/* ===== HOME PAGE ===== */
function renderHome() {
  const posts = getPosts();
  document.getElementById('stat-posts').textContent = posts.length;
  const featured = posts.filter(p => p.featured).slice(0,2);
  document.getElementById('featured-grid').innerHTML = featured.map((p,i) => `
    <div class="card" onclick="openArticle(${p.id})">
      <div class="card-img${i===1?' small':''}">${p.emoji}</div>
      <div class="card-body">
        <div class="card-category">${p.category}</div>
        <div class="card-title${i===1?' small':''}">${p.title}</div>
        <div class="card-meta">${p.author} · ${p.date}</div>
      </div>
    </div>`).join('');
  document.getElementById('home-recent-grid').innerHTML =
    posts.slice(-3).reverse().map(p => cardHTML(p)).join('');
}

/* ===== BLOG PAGE ===== */
let activeFilter = 'All';
function renderBlog() { filterPosts(); }
function setFilter(f, btn) {
  activeFilter = f;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  filterPosts();
}
function filterPosts() {
  const q = (document.getElementById('search-input')?.value || '').toLowerCase();
  let posts = getPosts();
  if (activeFilter !== 'All') posts = posts.filter(p => p.category === activeFilter);
  if (q) posts = posts.filter(p =>
    p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  document.getElementById('blog-count').textContent = posts.length + ' articles';
  document.getElementById('blog-grid').innerHTML = posts.length === 0
    ? '<div class="empty-state">🔍 No results found...</div>'
    : posts.map(p => cardHTML(p)).join('');
}
function cardHTML(p) {
  return `<div class="card" onclick="openArticle(${p.id})">
    <div class="card-img small">${p.emoji}</div>
    <div class="card-body">
      <div class="card-category">${p.category}</div>
      <div class="card-title small">${p.title}</div>
      <p style="font-size:0.85rem;color:var(--muted);margin:0.4rem 0 0.6rem;line-height:1.5">${p.summary}</p>
      <div class="card-meta">${p.author} · ${p.date}</div>
    </div>
  </div>`;
}

/* ===== ARTICLE PAGE ===== */
function openArticle(id) {
  const post = getPosts().find(p => p.id == id);
  if (!post) return;
  document.getElementById('art-category').textContent = post.category;
  document.getElementById('art-title').textContent = post.title;
  document.getElementById('art-meta').textContent = `${post.author} · ${post.date} · ${post.emoji}`;
  document.getElementById('art-body').innerHTML = post.content || `<p>${post.summary}</p>`;
  showPage('article');
  document.getElementById('nav-blog').classList.add('active');
}

/* ===== ADMIN / WRITE PAGE ===== */
function savePost() {
  const title    = document.getElementById('f-title').value.trim();
  const category = document.getElementById('f-category').value;
  const summary  = document.getElementById('f-summary').value.trim();
  const content  = document.getElementById('f-content').value.trim();
  const author   = document.getElementById('f-author').value.trim() || 'Anonymous';
  const emoji    = document.getElementById('f-emoji').value.trim() || '📝';
  if (!title || !category || !summary || !content) { showToast('⚠️ Please fill in all required fields.'); return; }
  const user = getUserPosts();
  user.push({
    id: Date.now(), title, category, summary,
    content: `<p>${content.replace(/\n\n/g,'</p><p>').replace(/\n/g,'<br>')}</p>`,
    author, emoji,
    date: new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),
    featured: false, isUser: true
  });
  savePosts(user);
  clearForm(); renderAdmin();
  showToast('✅ Post saved successfully!');
}
function clearForm() {
  ['f-title','f-category','f-summary','f-content','f-author','f-emoji']
    .forEach(id => { document.getElementById(id).value = ''; });
}
function deletePost(id) {
  if (!confirm('Are you sure you want to delete this post?')) return;
  savePosts(getUserPosts().filter(p => p.id != id));
  renderAdmin(); showToast('🗑️ Post deleted.');
}
function renderAdmin() {
  const user = getUserPosts();
  document.getElementById('saved-count').textContent = user.length + ' saved posts';
  document.getElementById('saved-list').innerHTML = user.length === 0
    ? '<div class="empty-state" style="font-size:1rem">No posts added yet.</div>'
    : user.map(p => `
      <div class="card" style="margin-bottom:0.75rem;cursor:default">
        <div class="card-body" style="display:flex;align-items:center;gap:1rem">
          <span style="font-size:1.8rem">${p.emoji}</span>
          <div style="flex:1">
            <div class="card-category">${p.category}</div>
            <strong style="font-family:var(--serif)">${p.title}</strong>
            <div class="card-meta">${p.author} · ${p.date}</div>
          </div>
          <div style="display:flex;gap:0.5rem">
            <button class="filter-btn" onclick="openArticle(${p.id})">Read</button>
            <button class="filter-btn" style="border-color:var(--accent);color:var(--accent)" onclick="deletePost(${p.id})">Delete</button>
          </div>
        </div>
      </div>`).join('');
}

/* ===== CONTACT PAGE ===== */
function sendMessage() {
  const name = document.getElementById('c-name').value.trim();
  const email = document.getElementById('c-email').value.trim();
  const msg = document.getElementById('c-message').value.trim();
  if (!name || !email || !msg) { showToast('⚠️ Name, email and message are required.'); return; }
  const messages = JSON.parse(localStorage.getItem('techblog_messages') || '[]');
  messages.push({ name, email, subject: document.getElementById('c-subject').value, msg, date: new Date().toLocaleString('en-GB') });
  localStorage.setItem('techblog_messages', JSON.stringify(messages));
  ['c-name','c-email','c-subject','c-message'].forEach(id => { document.getElementById(id).value = ''; });
  showToast('📨 Message sent — thank you!');
}

/* ===== DARK MODE TOGGLE ===== */
function toggleDark() {
  document.body.classList.toggle('dark');
  document.getElementById('dark-toggle').textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  localStorage.setItem('techblog_dark', document.body.classList.contains('dark') ? '1' : '0');
}

/* ===== TOAST NOTIFICATION ===== */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('techblog_dark') === '1') {
    document.body.classList.add('dark');
    document.getElementById('dark-toggle').textContent = '☀️';
  }
  renderHome();
});
