const form = document.querySelector("#myForm");
const answerInput = document.querySelector("#answer");
const successMessage = document.querySelector(".success-message");
const failMessage = document.querySelector(".fail-message");
const retryButton = document.querySelector("#retryButton");
const loadingSpinner = document.querySelector(".loading-spinner")

const password = "Nyckel1";

const path = "./public/ElevenLabs_Positive_chime_for_accepted_user_input.mp3";
const audio = new Audio(path);

let loading = false

function checkAnswer(event) {
  event.preventDefault();
  loading = true
  const formdata = new FormData(event.target);
  const answer = formdata.get("answer").trim();
  simulateLoading(loading)

  if (answer === password) {
    setTimeout(() => {
      success();
    }, 2000);
  } else {
    setTimeout(() => {
      fail();
    }, 1500);
  }
}

function success() {
  form.style.display = "none";
  failMessage.style.display = "none";
  successMessage.style.display = "block";
  loadingSpinner.style.display = "none"
  audio.play().catch(() => {
    // Browsers can block playback in restricted or offline contexts.
  });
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
    form.style.display = "none"
  loadingSpinner.style.display = "inline-flex"
  } else {
  loadingSpinner.style.display = "none"
  }

  loading = false
}

form.addEventListener("submit", checkAnswer);
retryButton.addEventListener("click", getBack);
