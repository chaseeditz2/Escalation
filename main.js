// Escalation website — static front-end starter.
// Blog entries are examples. Replace them with approved, real posts before publishing.
const posts = [
  {category:"announcement",label:"ANNOUNCEMENT",date:"WELCOME",title:"Welcome to the Escalation hub",excerpt:"This is the central place for official community announcements, news, and updates.",url:"about.html"},
  {category:"development",label:"DEVELOPMENT",date:"COMING SOON",title:"Follow development in one place",excerpt:"Project progress and approved previews from the Escalation team will be collected here.",url:"development.html"},
  {category:"community",label:"COMMUNITY",date:"GET INVOLVED",title:"Be part of the conversation",excerpt:"Connect with the community, share ideas, and keep up with what's happening.",url:"about.html"}
];

function renderPosts(target, filter="all") {
  if (!target) return;
  const visible = posts.filter(post => filter === "all" || post.category === filter);
  target.innerHTML = visible.map(post => `
    <article class="post-card">
      <div class="post-top"><span class="tag ${post.category === "development" ? "tag-blue" : ""}">${post.label}</span><span class="post-date">${post.date}</span></div>
      <h3>${post.title}</h3><p>${post.excerpt}</p><a class="card-link" href="${post.url}">Read more →</a>
    </article>`).join("");
  const empty = document.getElementById("empty-state");
  if (empty) empty.hidden = visible.length !== 0;
}

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const blog = document.getElementById("blog-posts");
  if (blog) {
    renderPosts(blog);
    document.querySelectorAll("[data-filter]").forEach(button => {
      button.addEventListener("click", () => {
        document.querySelectorAll("[data-filter]").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        renderPosts(blog, button.dataset.filter);
      });
    });
  }

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
});