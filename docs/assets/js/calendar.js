// Material also emits this event after instant navigation.
document$.subscribe(() => {
  const frame = document.querySelector("iframe[data-calendar]");
  if (!frame || frame.hasAttribute("src")) return;
  const url = new URL(frame.dataset.calendar);
  if (matchMedia("(max-width: 768px)").matches) {
    url.searchParams.set("mode", "AGENDA");
  }
  frame.src = url.href;
});
