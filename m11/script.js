const STORAGE_KEYS = {
  theme: "wsoj-m11-theme",
  checklist: "wsoj-m11-checklist",
};

const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

// 1. Pengaturan Tema (Gelap / Terang)
function initTheme() {
  const toggleBtn = document.getElementById("theme-toggle");
  const iconEl = document.getElementById("theme-icon");
  const labelEl = document.getElementById("theme-label");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);

    if (iconEl && labelEl) {
      const isLight = theme === "light";
      iconEl.textContent = isLight ? "🌙" : "☀️";
      labelEl.textContent = isLight ? "Mode Gelap" : "Mode Terang";
    }
  }

  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || "dark";
  applyTheme(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "light" ? "dark" : "light";
      applyTheme(next);
      showToast(`Tema diubah ke ${next === "light" ? "Mode Terang" : "Mode Gelap"}`);
    });
  }
}

// 2. Interaksi Highlight "GitHub"
function initGithubHighlight() {
  const githubBtn = document.getElementById("github");
  if (!githubBtn) return;

  const colors = ["#facc15", "#38bdf8", "#4ade80", "#f472b6"];
  let index = 0;

  githubBtn.addEventListener("click", () => {
    index = (index + 1) % colors.length;
    githubBtn.style.color = colors[index];
    showToast("Halo dari modul GitHub matkul WSOJ!");
  });
}

// 3. Salin Perintah Git ke Clipboard
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function initCopyButtons() {
  const buttons = document.querySelectorAll(".btn-copy");

  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const command = btn.getAttribute("data-command");
      if (!command) return;

      try {
        await copyText(command);
        const originalText = btn.textContent;
        btn.textContent = "Tersalin!";
        btn.classList.add("copied");
        showToast(`Disalin: ${command}`);

        setTimeout(() => {
          btn.textContent = originalText;
          btn.classList.remove("copied");
        }, 1400);
      } catch {
        showToast("Gagal menyalin perintah.");
      }
    });
  });
}

// 4. Checklist Progres Modul
function initChecklist() {
  const checkboxes = Array.from(
    document.querySelectorAll('#checklist input[type="checkbox"]'),
  );
  const progressFill = document.getElementById("progress-fill");
  const progressWrap = document.getElementById("progress-bar-wrap");
  const progressText = document.getElementById("progress-text");
  const resetBtn = document.getElementById("reset-checklist");

  if (!checkboxes.length) return;

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.checklist) || "{}");
    } catch {
      return {};
    }
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEYS.checklist, JSON.stringify(state));
  }

  function updateProgress() {
    const done = checkboxes.filter((cb) => cb.checked).length;
    const total = checkboxes.length;
    const percent = Math.round((done / total) * 100);

    if (progressFill) progressFill.style.width = `${percent}%`;
    if (progressWrap) progressWrap.setAttribute("aria-valuenow", String(percent));
    if (progressText) progressText.textContent = `${done}/${total} selesai`;

    if (done === total) {
      showToast("Mantap! Semua langkah modul selesai.");
    }
  }

  const saved = loadState();
  checkboxes.forEach((cb) => {
    const key = cb.getAttribute("data-step");
    if (key && saved[key]) {
      cb.checked = true;
    }

    cb.addEventListener("change", () => {
      const state = loadState();
      if (key) state[key] = cb.checked;
      saveState(state);
      updateProgress();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      checkboxes.forEach((cb) => {
        cb.checked = false;
      });
      localStorage.removeItem(STORAGE_KEYS.checklist);
      updateProgress();
      showToast("Checklist direset.");
    });
  }

  updateProgress();
}

// 5. Sapaan Otomatis Berdasarkan Waktu
function initGreeting() {
  const greetingEl = document.getElementById("greeting");
  if (!greetingEl) return;

  const hour = new Date().getHours();
  let sapaan = "Selamat Malam";

  if (hour >= 4 && hour < 11) {
    sapaan = "Selamat Pagi";
  } else if (hour >= 11 && hour < 15) {
    sapaan = "Selamat Siang";
  } else if (hour >= 15 && hour < 18) {
    sapaan = "Selamat Sore";
  }

  greetingEl.textContent = `Halo! ${sapaan}`;
}

initGreeting();
initTheme();
initGithubHighlight();
initCopyButtons();
initChecklist();
