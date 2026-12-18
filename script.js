const guitars = {
  luna: {
    name: "Luna Semi-Hollow",
    type: "Электрика · semi-hollow",
    badge: "Электро",
    image: "assets/luna.jpg",
    alt: "Белая полуакустическая гитара Luna с золотой фурнитурой",
    focus: "50% 48%",
    desc: "Белая полуакустика с резонаторными отверстиями и золотой фурнитурой. В ней есть та самая мягкость, которая делает блюз и рокабилли уютными, а не музейными. Хамбакеры дают плотность, корпус — воздух, а лунный характер — повод играть чуть медленнее.",
    specs: [
      ["Корпус", "Полуакустический, клён"],
      ["Гриф", "Клён, палисандр, 22 лада"],
      ["Мензура", "24.75\""],
      ["Звукосниматели", "2 хамбакера"],
      ["Бридж", "Tune-o-matic + трапеция"],
      ["Фурнитура", "Золото"],
      ["Отделка", "Жемчужно-белая"],
      ["Особенность", "F-отверстия и лунный tailpiece"]
    ],
    tags: ["blues", "rockabilly", "jazz", "indie", "pop"],
    note: "Идеальна для блюза с чистым звуком, рокабилли, джазового аккомпанемента и инди-баллад."
  },
  sg: {
    name: "Gibson SG",
    type: "Электрика · solid body",
    badge: "Электро",
    image: "assets/sg.jpg",
    alt: "Красная электрогитара Gibson SG с тремоло Maestro Vibrola",
    focus: "50% 58%",
    desc: "Красная, злая и невероятно удобная. Двойной срез, тонкий гриф и рычаг Maestro Vibrola — для тех, кто любит вибрато и громкие аккорды. Молниевидные инкрустации добавляют характер, а хамбакеры — напор, который не нужно просить дважды.",
    specs: [
      ["Корпус", "Махагон"],
      ["Гриф", "Махагон, палисандр, 24 лада"],
      ["Мензура", "24.75\""],
      ["Звукосниматели", "2 хамбакера"],
      ["Бридж", "Tune-o-matic + Maestro Vibrola"],
      ["Фурнитура", "Хром"],
      ["Отделка", "Вишнёвый красный"],
      ["Особенность", "Молниевидные инкрустации"]
    ],
    tags: ["classic rock", "hard rock", "blues rock", "punk", "stoner"],
    note: "Идеальна для классического рока, хард-рока, блюз-рока, панка и всего, где нужен плотный хамбакерный саунд."
  },
  enya: {
    name: "Enya Nova Go",
    type: "Акустика · carbon fiber",
    badge: "Акустика",
    image: "assets/enya.jpg",
    alt: "Белая карбоновая акустическая гитара Enya Nova Go",
    focus: "50% 55%",
    desc: "Карбоновая акустика, которую не страшно взять в дорогу. Лёгкая, прочная, с встроенной электроникой и современным чистым голосом. Она не заменяет деревянную гитару — она расширяет географию.",
    specs: [
      ["Корпус", "Карбоновый композит"],
      ["Гриф", "Карбон, 20 ладов"],
      ["Мензура", "23.6\" (travel)"],
      ["Электроника", "Встроенный звукосниматель"],
      ["Бридж", "Карбоновый"],
      ["Фурнитура", "Чёрный металл"],
      ["Отделка", "Матовый белый"],
      ["Особенность", "Не боится влажности и перепадов температур"]
    ],
    tags: ["travel", "practice", "pop", "fingerstyle", "singer-songwriter"],
    note: "Идеальна для поездок, репетиций в дороге, съёмок в незнакомых местах и песен под открытым небом."
  },
  takamine: {
    name: "Takamine",
    type: "Акустика · OM / 000",
    badge: "Акустика",
    image: "assets/takamine.jpg",
    alt: "Акустическая гитара Takamine с цветочной инкрустацией на грифе",
    focus: "50% 60%",
    desc: "Тёплая, собранная акустика с красивой цветочной инкрустацией на грифе. Универсальный инструмент для аккомпанемента и фингерстайла: здесь есть и деревянная теплота, и достаточно ясности, чтобы каждая нота не потерялась.",
    specs: [
      ["Корпус", "OM / 000, ель + палисандр"],
      ["Гриф", "Махагон, палисандр, 20 ладов"],
      ["Мензура", "25.4\""],
      ["Бридж", "Палисандр"],
      ["Фурнитура", "Золото"],
      ["Отделка", "Натуральная"],
      ["Пикгард", "Тортис"],
      ["Особенность", "Цветочная инкрустация на грифе"]
    ],
    tags: ["folk", "fingerstyle", "country", "singer-songwriter", "acoustic pop"],
    note: "Идеальна для фингерстайла, фолка, кантри и тихих акустических сетов."
  },
  crafter: {
    name: "Crafter",
    type: "Акустика · grand auditorium",
    badge: "Акустика",
    image: "assets/crafter.jpg",
    alt: "Акустическая гитара Crafter с вырезом и звукоснимателем",
    focus: "50% 58%",
    desc: "Богатая отделка, удобный вырез и звукосниматель для тех вечеров, когда нужен звук в линию. Тёплый деревянный тембр, который хорошо сидит в миксе и не спорит с голосом.",
    specs: [
      ["Корпус", "Grand auditorium с вырезом"],
      ["Верх", "Ель"],
      ["Гриф", "Махагон, палисандр, 20 ладов"],
      ["Мензура", "25.5\""],
      ["Звукосниматель", "Магнитный, в розетке"],
      ["Бридж", "Палисандр"],
      ["Отделка", "Натуральный орех"],
      ["Особенность", "Перламутровая роза на грифе"]
    ],
    tags: ["acoustic rock", "folk", "blues", "country", "live"],
    note: "Идеальна для акустического рока, фолка, блюза и живых выступлений с подключением."
  },
  jazzmaster: {
    name: "Fender Jazzmaster",
    type: "Электрика · offset",
    badge: "Электро",
    image: "assets/jazzmaster.jpg",
    alt: "Голубая электрогитара Fender Jazzmaster с золотым пикгардом",
    focus: "58% 42%",
    desc: "Голубая мечта с золотым пикгардом. Плавающее тремоло, мягкие single-coil и характерный «колокольчик» — от сёрфа до шугейза. Гитара, которой можно играть тихо, а звучать просторно.",
    specs: [
      ["Корпус", "Ольха"],
      ["Гриф", "Клён, палисандр, 21 лад"],
      ["Мензура", "25.5\""],
      ["Звукосниматели", "2 Jazzmaster single-coil"],
      ["Бридж", "Плавающее тремоло с локом"],
      ["Фурнитура", "Хром"],
      ["Отделка", "Metallic blue"],
      ["Особенность", "Анодированный золотой пикгард"]
    ],
    tags: ["surf rock", "indie", "alternative", "shoegaze", "dream pop"],
    note: "Идеальна для сёрфа, инди, альтернативы, шугейза, дрим-попа и медленных гитарных текстур."
  }
};

const modal = document.getElementById("guitar-modal");
const modalImage = document.getElementById("modal-image");
const modalBadge = document.getElementById("modal-badge");
const modalType = document.getElementById("modal-type");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalSpecs = document.getElementById("modal-specs");
const modalTags = document.getElementById("modal-tags");
const modalNote = document.getElementById("modal-note");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");

const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");
const filterNote = document.getElementById("filter-note");
const filterButtons = [...document.querySelectorAll(".filter")];
const guitarCards = [...document.querySelectorAll(".guitar-card")];

let lastFocused = null;

function setBodyLock(isLocked) {
  document.body.classList.toggle("modal-open", isLocked);
}

function openGuitar(key) {
  const guitar = guitars[key];
  if (!guitar) return;

  lastFocused = document.activeElement;

  modalImage.src = guitar.image;
  modalImage.alt = guitar.alt;
  modalImage.style.objectPosition = guitar.focus;
  modalBadge.textContent = guitar.badge;
  modalType.textContent = guitar.type;
  modalTitle.textContent = guitar.name;
  modalDesc.textContent = guitar.desc;
  modalNote.textContent = guitar.note;

  modalSpecs.replaceChildren();
  guitar.specs.forEach(([label, value]) => {
    const row = document.createElement("div");
    row.className = "modal-spec-row";

    const rowLabel = document.createElement("span");
    rowLabel.textContent = label;

    const rowValue = document.createElement("strong");
    rowValue.textContent = value;

    row.append(rowLabel, rowValue);
    modalSpecs.append(row);
  });

  modalTags.replaceChildren();
  guitar.tags.forEach((tag) => {
    const tagEl = document.createElement("span");
    tagEl.textContent = tag;
    modalTags.append(tagEl);
  });

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  setBodyLock(true);
  requestAnimationFrame(() => modal.querySelector(".modal-close").focus());
}

function closeGuitar() {
  if (!modal.classList.contains("is-open")) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  setBodyLock(false);
  if (lastFocused) lastFocused.focus();
}

function openLightbox(src, alt, caption) {
  lastFocused = document.activeElement;
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightboxCaption.textContent = caption;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  setBodyLock(true);
  requestAnimationFrame(() => lightbox.querySelector(".lightbox-close").focus());
}

function closeLightbox() {
  if (!lightbox.classList.contains("is-open")) return;
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  setBodyLock(false);
  if (lastFocused) lastFocused.focus();
}

function closeNav() {
  mainNav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Открыть меню");
}

function applyFilter(filter) {
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  let visibleCount = 0;

  guitarCards.forEach((card) => {
    const shouldShow = filter === "all" || card.dataset.type === filter;
    card.classList.toggle("is-hidden", !shouldShow);
    card.classList.remove("is-entering");

    if (shouldShow) {
      visibleCount += 1;
      void card.offsetWidth;
      card.classList.add("is-entering");
    }
  });

  if (filter === "all") {
    filterNote.textContent = "Показаны все инструменты";
  } else if (filter === "electric") {
    filterNote.textContent = "Показаны 3 электрические гитары";
  } else {
    filterNote.textContent = "Показаны 3 акустические гитары";
  }
}

document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => openGuitar(button.dataset.open));
});

document.querySelectorAll("[data-close]").forEach((element) => {
  element.addEventListener("click", closeGuitar);
});

document.querySelectorAll("[data-lightbox]").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    openLightbox(button.dataset.lightbox, image.alt, button.dataset.caption);
  });
});

document.querySelectorAll("[data-lightbox-close]").forEach((element) => {
  element.addEventListener("click", closeLightbox);
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
});

navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNav);
});

document.addEventListener("click", (event) => {
  if (!mainNav.classList.contains("is-open")) return;
  if (event.target.closest(".site-header")) return;
  closeNav();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeGuitar();
    closeLightbox();
    closeNav();
  }

  if (event.key === "Tab" && lightbox.classList.contains("is-open")) {
    event.preventDefault();
    lightbox.querySelector(".lightbox-close").focus();
    return;
  }

  if (event.key !== "Tab" || !modal.classList.contains("is-open")) return;

  const focusable = [...modal.querySelectorAll("button, a[href], [tabindex]:not([tabindex=\"-1\"])")].filter(
    (element) => !element.hasAttribute("disabled") && element.offsetParent !== null
  );

  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) closeNav();
});

document.getElementById("year").textContent = new Date().getFullYear();

const revealElements = document.querySelectorAll("[data-reveal]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  revealElements.forEach((element) => element.classList.add("reveal-init"));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
