const form = document.querySelector("#myForm");
const answerInput = document.querySelector("#answer");
const successMessage = document.querySelector(".success-message");
const failMessage = document.querySelector(".fail-message");
const retryButton = document.querySelector("#retryButton");
const loadingSpinner = document.querySelector(".loading-spinner");
const init = document.querySelector(".success-init")
const clue = document.querySelector(".success-clue")

const password = ["THISWILLBECORRECT", "test"];

const path = "./public/ElevenLabs_Positive_chime_for_accepted_user_input.mp3";
const audio = new Audio(path);

let loading = false;
let passwordFound = false;

function checkAnswer(event) {
  event.preventDefault();
  loading = true;
  const formdata = new FormData(event.target);
  const answer = formdata.get("answer").trim();
  simulateLoading(loading);
  for (i = 0; i < password.length; i++) {
    if (answer === password[i] && answer === password[0]) {
      passwordFound = true;
      setTimeout(() => {
        success();
      }, 2000);
    }
  }
  if (!passwordFound) {
  console.warn("Wrong password!");
    setTimeout(() => {
      fail();
    }, 1500);
  }
}

function success() {
  form.style.display = "none";
  failMessage.style.display = "none";
  successMessage.style.display = "block";
  loadingSpinner.style.display = "none";
  audio.play().catch(() => {
    // Browsers can block playback in restricted or offline contexts.
  });

  init.style.display = "block"

  setTimeout(() => {
    init.style.display = "none"
    clue.style.display = "block"
  }, 4000);
}

function fail() {
  form.style.display = "none";
  failMessage.style.display = "block";
  successMessage.style.display = "none";
  loadingSpinner.style.display = "none";
}

function getBack() {
  form.style.display = "block";
  failMessage.style.display = "none";
  successMessage.style.display = "none";
  answerInput.value = "";
  answerInput.focus();
}

function simulateLoading(isLoading) {
  if (isLoading) {
    form.style.display = "none";
    loadingSpinner.style.display = "inline-flex";
  } else {
    loadingSpinner.style.display = "none";
  }

  loading = false;
}

form.addEventListener("submit", checkAnswer);
retryButton.addEventListener("click", getBack);
