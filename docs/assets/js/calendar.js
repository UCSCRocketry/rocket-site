// MkDocs Material also emits document$ after instant navigation.
const compactCalendar = matchMedia("(max-width: 768px)");

function updateCalendar() {
  const frame = document.querySelector("iframe[data-calendar]");
  if (!frame) return;
  const url = new URL(frame.dataset.calendar);
  if (compactCalendar.matches) url.searchParams.set("mode", "AGENDA");
  if (frame.src !== url.href) frame.src = url.href;
}

document$.subscribe(updateCalendar);
compactCalendar.addEventListener("change", updateCalendar);
