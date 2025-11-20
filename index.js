const slider = document.querySelector(".slider");
const sliderValue = document.querySelector(".slider-value")

function updateSlider() {
  const value = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
  slider.style.background = `linear-gradient(to right, #a4ffaf 0%, #a4ffaf ${value}%, #18171f ${value}%, #18171f 100%)`;
  sliderValue.textContent = slider.value;
}

slider.addEventListener("input", updateSlider);
updateSlider();
