// Contents tree starts closed on small screens; copy buttons appear only when they work.
const side = document.querySelector(".side");
if (side) {
  if (matchMedia("(max-width: 900px)").matches) side.open = false;
  const here = side.querySelector("[aria-current]");
  if (here && here.offsetTop > side.clientHeight) side.scrollTop = here.offsetTop - side.clientHeight / 2;
}
if (navigator.clipboard) {
  for (const button of document.querySelectorAll(".copy")) {
    button.hidden = false;
    button.addEventListener("click", async () => {
      await navigator.clipboard.writeText(button.closest("figure").querySelector("code").textContent);
      button.textContent = "Copied";
      setTimeout(() => { button.textContent = "Copy"; }, 1500);
    });
  }
}
