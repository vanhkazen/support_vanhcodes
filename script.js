document.addEventListener("DOMContentLoaded", () => {
  initCommandPalette();

  const yearEl = document.getElementById("copyrightYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});

function initCommandPalette() {
  const cmdOverlay = document.getElementById("cmdOverlay");
  const cmdTriggerBtn = document.getElementById("cmdTriggerBtn");
  const cmdSearchInput = document.getElementById("cmdSearchInput");
  const cmdList = document.getElementById("cmdList");
  if (!cmdOverlay || !cmdTriggerBtn || !cmdSearchInput || !cmdList) return;

  const cmdItems = Array.from(cmdList.querySelectorAll(".cmd-item"));
  let selectedIndex = 0;

  function getVisibleItems() {
    return cmdItems.filter((item) => item.style.display !== "none");
  }

  function updateSelection() {
    const visible = getVisibleItems();
    cmdItems.forEach((item) => item.classList.remove("selected"));
    if (visible.length === 0) {
      selectedIndex = 0;
      return;
    }
    if (selectedIndex >= visible.length) selectedIndex = 0;
    if (selectedIndex < 0) selectedIndex = visible.length - 1;
    visible[selectedIndex].classList.add("selected");
  }

  function openPalette() {
    cmdOverlay.classList.add("active");
    cmdSearchInput.value = "";
    selectedIndex = 0;
    filterCommands("");
    cmdSearchInput.focus();
  }

  function closePalette() {
    cmdOverlay.classList.remove("active");
  }

  function executeItem(item) {
    if (!item) return;
    const action = item.getAttribute("data-action");
    const target = item.getAttribute("data-target");
    closePalette();

    if (action === "navigate" && target) {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else if (action === "external" && target) {
      window.open(target, "_blank", "noopener,noreferrer");
    }
  }

  cmdTriggerBtn.addEventListener("click", openPalette);

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdOverlay.classList.contains("active")) {
        closePalette();
      } else {
        openPalette();
      }
      return;
    }

    if (!cmdOverlay.classList.contains("active")) return;

    if (e.key === "Escape") {
      closePalette();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIndex += 1;
      updateSelection();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIndex -= 1;
      updateSelection();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const visible = getVisibleItems();
      executeItem(visible[selectedIndex]);
    }
  });

  cmdOverlay.addEventListener("click", (e) => {
    if (e.target === cmdOverlay) closePalette();
  });

  function filterCommands(query) {
    const q = query.toLowerCase().trim();
    cmdItems.forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(q) ? "flex" : "none";
    });
    selectedIndex = 0;
    updateSelection();
  }

  cmdSearchInput.addEventListener("input", (e) => {
    filterCommands(e.target.value);
  });

  cmdItems.forEach((item) => {
    item.addEventListener("click", () => executeItem(item));
  });
}
