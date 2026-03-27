
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".number");

  console.log("Найдено элементов:", counters.length); // 👈 ПРОВЕРКА

  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute("data-target"));
    let count = 0;

    const update = () => {
      count += Math.ceil(target / 60);

      if (count < target) {
        counter.textContent = count.toLocaleString();
        requestAnimationFrame(update);
      } else {
        counter.textContent = target.toLocaleString();
      }
    };

    update();
  });
});