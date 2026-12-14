// Material generates a skip link only for pages with a Markdown table of contents.
document$.subscribe(() => {
  const skip = document.querySelector('[data-md-component="skip"]');
  const article = document.querySelector("main article");
  if (!skip || !article || skip.querySelector("a")) return;
  article.id = "main-content";
  article.tabIndex = -1;
  const link = document.createElement("a");
  link.className = "md-skip";
  link.href = "#main-content";
  link.textContent = "Skip to content";
  link.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();
    requestAnimationFrame(() => article.focus({ preventScroll: true }));
    article.scrollIntoView({ block: "start" });
  });
  skip.append(link);
});
