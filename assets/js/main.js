const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation?.classList.toggle("is-open", !isOpen);
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  });
});

const revealElements = [...document.querySelectorAll(".reveal")];
const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

if (revealObserver) {
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

// Keep content visible if a browser suspends intersection callbacks in a background tab.
window.addEventListener("load", () => {
  requestAnimationFrame(() => {
    revealElements
      .filter((element) => element.getBoundingClientRect().top < window.innerHeight)
      .forEach((element) => element.classList.add("is-visible"));
  });
}, { once: true });

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const scene = document.querySelector("#cube-scene");
const cube = document.querySelector("#cube");
if (scene && cube && matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let frame = 0;
  scene.addEventListener("pointermove", (event) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const bounds = scene.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      cube.style.animationPlayState = "paused";
      cube.style.transform = `translate(-50%, -50%) rotateX(${-23 - y * 35}deg) rotateY(${-35 + x * 45}deg)`;
    });
  });
  scene.addEventListener("pointerleave", () => {
    cube.style.transform = "";
    cube.style.animationPlayState = "running";
  });
}

