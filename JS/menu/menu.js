import menuData from "../../db.json";

const menuRoot = document.getElementById("menu");

function hasChildren(item) {
  return Array.isArray(item.children) && item.children.length > 0;
}

function renderBrandLink(brand) {
  const label = brand.enTitle
    ? `${brand.title} <span class="site-menu__brand-en">${brand.enTitle}</span>`
    : brand.title;

  return `<a href="${brand.href}" class="site-menu__brand">${label}</a>`;
}

function renderGrandchildren(children) {
  if (!children.length) return "";

  return `
    <ul class="site-menu__sublist">
      ${children
        .map(
          (child) =>
            `<li><a href="${child.href}" class="site-menu__sublink">${child.title}</a></li>`,
        )
        .join("")}
    </ul>
  `;
}

function renderColumn(child) {
  const grandchildren = child.children || [];

  return `
    <div class="site-menu__column">
      <a href="${child.href}" class="site-menu__column-title">${child.title}</a>
      ${renderGrandchildren(grandchildren)}
    </div>
  `;
}

function renderDropdown(item) {
  const children = item.children || [];
  const isBrands = item.href === "/brands";

  if (isBrands) {
    return `
      <div class="site-menu__dropdown site-menu__dropdown--brands">
        <div class="site-menu__brands">
          ${children.map(renderBrandLink).join("")}
        </div>
      </div>
    `;
  }

  return `
    <div class="site-menu__dropdown">
      <div class="site-menu__dropdown-inner">
        <a href="${item.href}" class="site-menu__view-all">همه موارد این دسته</a>
        <div class="site-menu__columns">
          ${children.map(renderColumn).join("")}
        </div>
      </div>
    </div>
  `;
}

function renderMenuItem(item) {
  if (!hasChildren(item)) {
    return `
      <li class="site-menu__item">
        <a href="${item.href}" class="site-menu__link">${item.title}</a>
      </li>
    `;
  }

  return `
    <li class="site-menu__item site-menu__item--has-children">
      <div class="site-menu__trigger">
        <a href="${item.href}" class="site-menu__link">
          ${item.title}
          <span class="site-menu__chevron" aria-hidden="true"></span>
        </a>
        <button
          type="button"
          class="site-menu__arrow"
          aria-expanded="false"
          aria-label="باز کردن زیرمنو ${item.title}"
        ></button>
      </div>
      ${renderDropdown(item)}
    </li>
  `;
}

function renderMenu(items) {
  return `
    <div class="site-menu__wrap">
      <div class="site-menu__container">
        <button
          type="button"
          class="site-menu__toggle"
          aria-expanded="false"
          aria-controls="site-menu-panel"
        >
          <span class="site-menu__toggle-icon" aria-hidden="true"></span>
          <span>دسته‌بندی‌ها</span>
        </button>
        <div id="site-menu-panel" class="site-menu__panel">
          <ul class="site-menu__list">
            ${items.map(renderMenuItem).join("")}
          </ul>
        </div>
      </div>
    </div>
  `;
}

function closeAllSubmenus(container) {
  container.querySelectorAll(".site-menu__item--open").forEach((item) => {
    item.classList.remove("site-menu__item--open");
    const button = item.querySelector(".site-menu__arrow");
    if (button) button.setAttribute("aria-expanded", "false");
  });
}

function bindMenuEvents(container) {
  const toggle = container.querySelector(".site-menu__toggle");
  const panel = container.querySelector(".site-menu__panel");

  toggle?.addEventListener("click", () => {
    const isOpen = panel.classList.toggle("site-menu__panel--open");
    toggle.classList.toggle("site-menu__toggle--active", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));

    if (!isOpen) closeAllSubmenus(container);
  });

  container.querySelectorAll(".site-menu__arrow").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();

      const item = button.closest(".site-menu__item--has-children");
      if (!item) return;

      const isOpen = item.classList.contains("site-menu__item--open");

      if (window.matchMedia("(min-width: 1024px)").matches) {
        container
          .querySelectorAll(".site-menu__item--has-children")
          .forEach((menuItem) => {
            if (menuItem !== item) {
              menuItem.classList.remove("site-menu__item--open");
              menuItem
                .querySelector(".site-menu__arrow")
                ?.setAttribute("aria-expanded", "false");
            }
          });
      }

      item.classList.toggle("site-menu__item--open", !isOpen);
      button.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  container.querySelectorAll(".site-menu__item--has-children").forEach((item) => {
    item.addEventListener("mouseenter", () => {
      if (!window.matchMedia("(min-width: 1024px)").matches) return;

      container
        .querySelectorAll(".site-menu__item--has-children")
        .forEach((menuItem) => {
          menuItem.classList.remove("site-menu__item--open");
          menuItem
            .querySelector(".site-menu__arrow")
            ?.setAttribute("aria-expanded", "false");
        });

      item.classList.add("site-menu__item--open");
      item.querySelector(".site-menu__arrow")?.setAttribute("aria-expanded", "true");
    });
  });

  container.querySelector(".site-menu__list")?.addEventListener("mouseleave", () => {
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    closeAllSubmenus(container);
  });

  document.addEventListener("click", (event) => {
    if (!container.contains(event.target)) {
      panel?.classList.remove("site-menu__panel--open");
      toggle?.classList.remove("site-menu__toggle--active");
      toggle?.setAttribute("aria-expanded", "false");
      closeAllSubmenus(container);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    panel?.classList.remove("site-menu__panel--open");
    toggle?.classList.remove("site-menu__toggle--active");
    toggle?.setAttribute("aria-expanded", "false");
    closeAllSubmenus(container);
  });
}

async function initMenu() {
  if (!menuRoot) return;

  try {
    menuRoot.innerHTML = renderMenu(menuData.menu);
    bindMenuEvents(menuRoot);
  } catch (error) {
    menuRoot.innerHTML = `<p class="site-menu__error">خطا در بارگذاری منو</p>`;
    console.error(error);
  }
}

initMenu();
