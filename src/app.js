const form = document.querySelector("#myForm");
const succesMessage = document.querySelector(".success-message");
const failMessage = document.querySelector(".fail-message");

const path = "./public/ElevenLabs_Positive_chime_for_accepted_user_input.mp3";
const audio = new Audio(path);

function checkAnswer(event) {
  event.preventDefault();
  const formdata = new FormData(event.target);
  const password = "Nyckel1";
  const answer = formdata.get("answer");

  if (answer === password) {
    setTimeout(() => {
      success();
    }, 1000);
  } else {
    setTimeout(() => {
      fail();
    }, 1000);
  }
}

function success() {
  form.style.display = "none";
  failMessage.style.display = "none";
  succesMessage.style.display = "block";
  audio.play();
}

function fail() {
  form.style.display = "none";
  failMessage.style.display = "block";
  succesMessage.style.display = "none";
  audio.stop()
}

function getBack() {
  form.style.display = "block";
  failMessage.style.display = "none";
  succesMessage.style.display = "none";
  audio.stop()
}
