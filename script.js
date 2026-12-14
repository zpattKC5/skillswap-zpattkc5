// AI-generated card interactivity; each button controls its own detail panel.
document.querySelectorAll(".details-button").forEach((button) => {
  button.addEventListener("click", () => {
    const details = document.getElementById(button.getAttribute("aria-controls"));
    if (!details) return;

    const isExpanded = button.getAttribute("aria-expanded") === "true";
    details.hidden = isExpanded;
    button.setAttribute("aria-expanded", String(!isExpanded));
    button.textContent = isExpanded ? "View details" : "Hide details";
  });
});
