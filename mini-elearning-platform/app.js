// VibeLearn — Mini E‑Learning logic (local-first; no backend required)
(function () {
  // --- Sample course data ---
  const courses = [
    {
      id: "html-basics",
      title: "HTML Basics",
      level: "Beginner",
      duration: "1h 15m",
      description:
        "Learn the building blocks of the web: elements, attributes, semantic structure, and best practices.",
      lessons: [
        "What is HTML?",
        "Common tags: p, h1-h6, a, img, ul/ol, div/span",
        "Semantic HTML: header, nav, main, section, article, footer",
        "Forms and inputs",
      ],
    },
    {
      id: "css-fundamentals",
      title: "CSS Fundamentals",
      level: "Beginner",
      duration: "1h 30m",
      description:
        "Style your pages using selectors, the box model, flexbox, grid, and responsive techniques.",
      lessons: [
        "Selectors and specificity",
        "Box model and layout",
        "Flexbox basics",
        "Grid overview",
        "Responsive design",
      ],
    },
    {
      id: "js-essentials",
      title: "JavaScript Essentials",
      level: "Beginner",
      duration: "2h 00m",
      description:
        "Write interactive web pages with variables, functions, DOM manipulation, and events.",
      lessons: [
        "Variables and types",
        "Functions and scope",
        "DOM selection and events",
        "Arrays and objects",
        "Fetch API overview",
      ],
    },
  ];

  // --- Local storage helpers ---
  const storage = {
    getUser() {
      const user = localStorage.getItem("vc_user");
      return user && user !== "" ? user : null;
    },
    setUser(name) {
      if (!name) return;
      localStorage.setItem("vc_user", name);
    },
    clearUser() {
      localStorage.removeItem("vc_user");
    },
    _key(user) {
      return `vc_completed_${user ?? "guest"}`;
    },
    getCompleted(user) {
      try {
        const raw = localStorage.getItem(this._key(user));
        return raw ? JSON.parse(raw) : [];
      } catch {
        return [];
      }
    },
    setCompleted(user, list) {
      localStorage.setItem(this._key(user), JSON.stringify(list ?? []));
    },
    toggleCompleted(user, courseId) {
      const list = this.getCompleted(user);
      const idx = list.indexOf(courseId);
      if (idx >= 0) list.splice(idx, 1);
      else list.push(courseId);
      this.setCompleted(user, list);
      return list;
    },
  };

  // --- DOM elements ---
  const els = {
    loginForm: document.getElementById("login-form"),
    nameInput: document.getElementById("name-input"),
    userInfo: document.getElementById("user-info"),
    username: document.getElementById("username"),
    logoutBtn: document.getElementById("logout-btn"),

    courseList: document.getElementById("course-list"),
    detailRoot: document.getElementById("course-detail"),
    search: document.getElementById("search"),
  };

  let state = {
    user: storage.getUser(),
    selectedId: null,
    filter: "",
  };

  // --- Rendering ---
  function renderUserArea() {
    if (state.user) {
      els.loginForm.classList.add("hidden");
      els.userInfo.classList.remove("hidden");
      els.username.textContent = state.user;
    } else {
      els.loginForm.classList.remove("hidden");
      els.userInfo.classList.add("hidden");
      els.username.textContent = "";
    }
  }

  function renderCourseList() {
    const completed = storage.getCompleted(state.user);
    const filter = state.filter.trim().toLowerCase();

    const filtered = courses.filter((c) =>
      [c.title, c.description, c.level].some((t) =>
        String(t).toLowerCase().includes(filter)
      )
    );

    els.courseList.innerHTML = "";

    filtered.forEach((course) => {
      const li = document.createElement("li");
      li.className = `course-item${state.selectedId === course.id ? " active" : ""}`;
      li.setAttribute("data-id", course.id);
      li.innerHTML = `
        <div>
          <div class="course-title">${course.title}</div>
          <div class="detail-meta">${course.level} • ${course.duration}</div>
        </div>
        <div>
          <span class="badge ${completed.includes(course.id) ? "success" : ""}">
            ${completed.includes(course.id) ? "Completed" : "Not completed"}
          </span>
        </div>
      `;
      li.addEventListener("click", () => selectCourse(course.id));
      els.courseList.appendChild(li);
    });

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.style.padding = "12px 16px";
      empty.textContent = "No courses match your search.";
      els.courseList.appendChild(empty);
    }
  }

  function renderCourseDetail() {
    const course = courses.find((c) => c.id === state.selectedId);
    if (!course) {
      els.detailRoot.innerHTML = `
        <div class="empty-state"><p>Select a course to see its details.</p></div>
      `;
      return;
    }
    const completed = storage.getCompleted(state.user).includes(course.id);
    els.detailRoot.innerHTML = `
      <div class="detail-header">
        <div>
          <div class="detail-title">${course.title}</div>
          <div class="detail-meta">${course.level} • ${course.duration}</div>
        </div>
        <div class="actions">
          <button id="toggle-complete" class="btn ${completed ? "success" : "primary"}" aria-pressed="${completed}">
            ${completed ? "Mark as Incomplete" : "Mark as Completed"}
          </button>
          <button id="start-course" class="btn ghost">Start Course</button>
        </div>
      </div>
      <p class="detail-desc">${course.description}</p>
      <h3>Lessons</h3>
      <ul class="lesson-list">
        ${course.lessons.map((l) => `<li class="lesson">${l}</li>`).join("")}
      </ul>
    `;

    const toggleBtn = document.getElementById("toggle-complete");
    toggleBtn.addEventListener("click", () => {
      if (!state.user) {
        // Simple prompt flow for not-logged-in users
        const name = prompt("Enter your name to track progress:");
        if (name && name.trim()) {
          state.user = name.trim();
          storage.setUser(state.user);
          renderUserArea();
        } else {
          return; // do nothing if user cancels
        }
      }
      storage.toggleCompleted(state.user, course.id);
      renderCourseList();
      renderCourseDetail();
    });

    const startBtn = document.getElementById("start-course");
    startBtn.addEventListener("click", () => {
      alert("This is a prototype. In a full app, this would launch the learning player.");
    });
  }

  function selectCourse(id) {
    state.selectedId = id;
    renderCourseList();
    renderCourseDetail();
  }

  // --- Events ---
  els.loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (els.nameInput.value || "").trim();
    if (!name) return;
    state.user = name;
    storage.setUser(name);
    renderUserArea();
    renderCourseList();
  });

  els.logoutBtn.addEventListener("click", () => {
    storage.clearUser();
    state.user = null;
    renderUserArea();
    renderCourseList();
    renderCourseDetail();
  });

  els.search.addEventListener("input", (e) => {
    state.filter = e.target.value || "";
    renderCourseList();
  });

  // --- Init ---
  function init() {
    renderUserArea();
    renderCourseList();
    renderCourseDetail();
  }

  document.addEventListener("DOMContentLoaded", init);
})();

