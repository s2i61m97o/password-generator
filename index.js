const slider = document.querySelector(".slider");
const sliderValue = document.querySelector(".slider-value");
const checkBoxes = document.querySelectorAll(".checkbox");
const submitButton = document.querySelector(".generate");
const passwordOutput = document.querySelector(".psswrd-out");
const copyIcon = document.querySelector(".copy-icon");
const copied = document.querySelector(".copied");
const strengthTxt = document.querySelector(".strength-txt");
const strengthBar = document.querySelectorAll(".bar");
console.log(strengthBar[0])

//SET STARTING STATE

let selectedState = {
  uppercase: false,
  lowercase: false,
  numbers: false,
  symbols: false,
};

let passwordLength;

let options = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%&*",
};

// EVENT LISTENERS

slider.addEventListener("input", updateSlider);
updateSlider();

checkBoxes.forEach((box) => {
  box.addEventListener("click", (e) => {
    box.classList.toggle("checked");
    let optionName = box.attributes.name.nodeValue;

    box.classList.contains("checked")
      ? (selectedState[optionName] = true)
      : (selectedState[optionName] = false);
  });
});

submitButton.addEventListener("click", () => {
  let generatedPassword = makePassword(passwordLength, selectedState, options);
  setStrength();
  passwordOutput.innerText = generatedPassword;
});

copyIcon.addEventListener(["click"], () => {
  let copyText = passwordOutput.innerText;
  updateClipboard(copyText);
});

// FUNCTION DECLARATIONS

// Create Password
function makePassword(length, state, options) {
  let password = "";
  let result = "";

  for (const prop in state) {
    if (selectedState[prop] === true) {
      result = result + makeRandomCharString(length, options[prop]);
    }
  }

  password = makeRandomCharString(length, result);
  return password;
}

function makeRandomCharString(length, characters) {
  let result = "";
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

// Function for working slider + getting value
function updateSlider() {
  const value = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
  slider.style.background = `linear-gradient(to right, #a4ffaf 0%, #a4ffaf ${value}%, #18171f ${value}%, #18171f 100%)`;
  sliderValue.textContent = slider.value;
  passwordLength = slider.value;
}

// Allow user to copy password
function updateClipboard(copyText) {
  navigator.clipboard.writeText(copyText).then(
    () => {
      displayCopyTxt();
      setTimeout(removeCopyTxt, 5000);
    },
    () => {
      alert("Unable to copy, please try again");
    }
  );
}

function displayCopyTxt() {
  copied.style.display = "inline";
}

function removeCopyTxt() {
  copied.style.display = "none";
}


// Formula and function of setting the strength of generated password
function setStrength() {
  let strengthRating = 0;
  let strength = "";
  strengthBar.forEach((bar) => {
    bar.classList.remove("too-weak", "weak", "medium", "strong");
  });

  if (passwordLength < 11) {
    strengthRating = 1;
  } else if (passwordLength < 14) {
    strengthRating = 2;
  } else if (passwordLength < 17) {
    strengthRating = 3;
  } else {
    strengthRating = 4;
  }

  for (state in selectedState) {
    if (selectedState[state] === true) {
      strengthRating++;
    }
  }

  if (strengthRating < 4) {
    strength = "TOO WEAK!";
    strengthBar[0].classList.add("too-weak");
  } else if (strengthRating < 6) {
    strength = "WEAK";
    for (let i = 0; i < 2; i++) {
      strengthBar[i].classList.add("weak");
    }
  } else if (strengthRating < 8) {
    strength = "MEDIUM";
    for (let i = 0; i < 3; i++) {
      strengthBar[i].classList.add("medium");
    }
  } else {
    strength = "STRONG";
    for (let i = 0; i < 4; i++) {
      strengthBar[i].classList.add("strong");
    }
  }

  strengthTxt.innerText = strength;
}

