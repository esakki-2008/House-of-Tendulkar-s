/* ============================================================
   MENU — category tabs rendered from central data (js/data.js)
   Empty categories intentionally show "Menu details coming soon".
   ============================================================ */

export function initMenu() {
  const tabsWrap = document.getElementById("menuTabs");
  const panel = document.getElementById("menuPanel");
  if (!tabsWrap || !panel || typeof HOT === "undefined") return;

  const entries = Object.entries(HOT.menu);
  let activeKey = entries[0][0];

  /* ----- tabs ----- */
  tabsWrap.innerHTML = entries
    .map(
      ([key, cat]) =>
        `<button class="menu__tab" role="tab" id="tab-${key}"
          aria-selected="${key === activeKey}" aria-controls="menuPanel"
          data-key="${key}" tabindex="${key === activeKey ? 0 : -1}">${cat.label}</button>`
    )
    .join("");

  function renderPanel() {
    const cat = HOT.menu[activeKey];
    panel.setAttribute("aria-labelledby", `tab-${activeKey}`);
    let inner = `<p class="menu__note-text">${cat.note || ""}</p>`;

    if (cat.dishes.length) {
      inner += `<ul class="menu__dishes" role="list">${cat.dishes
        .map((d) => `<li><span class="diamond" aria-hidden="true">◆</span><span class="menu__dish-name">${d}</span></li>`)
        .join("")}</ul>`;
    } else {
      inner += `<p class="menu__soon">Menu details coming soon</p>`;
    }

    panel.innerHTML = `<div class="menu__panel-inner">${inner}</div>`;
  }

  function selectTab(key, focus = false) {
    activeKey = key;
    tabsWrap.querySelectorAll(".menu__tab").forEach((tab) => {
      const selected = tab.dataset.key === key;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    renderPanel();
    if (focus) tabsWrap.querySelector(`[data-key="${key}"]`)?.focus();
  }

  tabsWrap.addEventListener("click", (e) => {
    const tab = e.target.closest(".menu__tab");
    if (tab) selectTab(tab.dataset.key);
  });

  /* Arrow-key support for the tablist */
  tabsWrap.addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    const keys = entries.map(([k]) => k);
    let i = keys.indexOf(activeKey);
    if (e.key === "ArrowRight") i = (i + 1) % keys.length;
    if (e.key === "ArrowLeft") i = (i - 1 + keys.length) % keys.length;
    if (e.key === "Home") i = 0;
    if (e.key === "End") i = keys.length - 1;
    e.preventDefault();
    selectTab(keys[i], true);
  });

  renderPanel();
}
