const liftWindow = document.querySelector("[data-lift-window]");

if (liftWindow && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || entry.intersectionRatio < 1) return;
    liftWindow.setAttribute("data-raised", "");
    observer.disconnect();
  }, { threshold: 1 });

  observer.observe(liftWindow);
}
