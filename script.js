const posts = [
  {
    id: 1,
    author: "Luna Hart",
    handle: "@lunahart",
    time: "2h",
    content:
      "The future of social design is bright — and playful. Keep your feed clean, meaningful, and human-centered.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    likes: 124,
    replies: 18,
    reposts: 9,
  },
  {
    id: 2,
    author: "Mika Jones",
    handle: "@mika.codes",
    time: "4h",
    content:
      "Building a responsive UI without a backend is a great way to prototype interactions and test motion states.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    likes: 86,
    replies: 12,
    reposts: 4,
  },
  {
    id: 3,
    author: "Ava Nguyen",
    handle: "@avan",
    time: "1d",
    content:
      "Design systems help teams scale faster. These quick UI building blocks are the same idea behind reusable components.",
    image: "",
    likes: 230,
    replies: 34,
    reposts: 18,
  },
];

const trends = [
  { label: "Design", count: "24.9K Tweets" },
  { label: "Responsive UI", count: "16.4K Tweets" },
  { label: "Web Components", count: "9.1K Tweets" },
];

const suggestions = [
  { name: "Taylor Brooks", handle: "@taylorb" },
  { name: "Riya Patel", handle: "@riya_p" },
  { name: "Noah Chen", handle: "@noah.codes" },
];

const feedElement = document.getElementById("feed");
const trendList = document.getElementById("trend-list");
const suggestionList = document.getElementById("suggestion-list");
const postInput = document.getElementById("post-input");
const postButton = document.getElementById("post-button");

function createPostCard(post) {
  const imageMarkup = post.image
    ? `<div class="post-image"><img src="${post.image}" alt="Post image" /></div>`
    : "";

  return `
    <article class="feed-card" data-post-id="${post.id}">
      <div class="post-author">
        <div class="avatar">${post.author
          .split(" ")
          .map((word) => word[0])
          .join("")}</div>
        <div class="author-meta">
          <strong>${post.author}</strong>
          <p class="meta-subtitle">${post.handle} · ${post.time}</p>
        </div>
      </div>
      <p class="post-copy">${post.content}</p>
      ${imageMarkup}
      <div class="post-actions">
        <button class="action-button comment-btn" type="button">
          <span>💬</span>
          <strong>${post.replies}</strong>
        </button>
        <button class="action-button repost-btn" type="button">
          <span>🔁</span>
          <strong>${post.reposts}</strong>
        </button>
        <button class="action-button like-btn" type="button">
          <span>❤️</span>
          <strong>${post.likes}</strong>
        </button>
        <button class="action-button share-btn" type="button">
          <span>📤</span>
          <span>Share</span>
        </button>
      </div>
    </article>
  `;
}

function renderFeed() {
  feedElement.innerHTML = posts.map(createPostCard).join("");
}

function renderTrends() {
  trendList.innerHTML = trends
    .map(
      (trend) => `
      <li class="trend-item">
        <div class="trend-meta">
          <span class="trend-count">Trending</span>
          <span class="trend-name">${trend.label}</span>
        </div>
        <span>${trend.count}</span>
      </li>`,
    )
    .join("");
}

function renderSuggestions() {
  suggestionList.innerHTML = suggestions
    .map(
      (person) => `
      <li class="suggestion-item">
        <div class="suggestion-meta">
          <span class="suggestion-name">${person.name}</span>
          <span class="suggestion-handle">${person.handle}</span>
        </div>
        <button class="follow-btn" type="button">Follow</button>
      </li>`,
    )
    .join("");
}

function attachFeedActions() {
  feedElement.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    const card = button.closest(".feed-card");
    const postId = Number(card.dataset.postId);
    const post = posts.find((item) => item.id === postId);
    if (!post) return;

    if (button.classList.contains("like-btn")) {
      button.classList.toggle("active");
      post.likes += button.classList.contains("active") ? 1 : -1;
      button.querySelector("strong").textContent = post.likes;
    }

    if (button.classList.contains("comment-btn")) {
      button.classList.add("active");
      post.replies += 1;
      button.querySelector("strong").textContent = post.replies;
    }

    if (button.classList.contains("repost-btn")) {
      button.classList.add("active");
      post.reposts += 1;
      button.querySelector("strong").textContent = post.reposts;
    }
  });
}

function handlePostCreation() {
  postButton.addEventListener("click", () => {
    const text = postInput.value.trim();
    if (!text) {
      postInput.focus();
      return;
    }

    const newPost = {
      id: posts.length + 1,
      author: "You",
      handle: "@you",
      time: "just now",
      content: text,
      image: "",
      likes: 0,
      replies: 0,
      reposts: 0,
    };

    posts.unshift(newPost);
    renderFeed();
    attachFeedActions();
    postInput.value = "";
  });
}

function init() {
  renderFeed();
  renderTrends();
  renderSuggestions();
  attachFeedActions();
  handlePostCreation();
}

init();
