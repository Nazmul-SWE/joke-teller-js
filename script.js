// grab the button and the joke text from the page
const button = document.getElementById("button");
const jokeText = document.getElementById("joke");

// where we get the jokes from (safe-mode skips the rude ones)
const apiUrl =
  "https://v2.jokeapi.dev/joke/Programming,Miscellaneous,Pun?safe-mode";

// let people click the button again
function enableButton() {
  button.disabled = false;
}

// make the browser read the joke out loud
function speak(joke) {
  const speech = new SpeechSynthesisUtterance(joke);
  speech.lang = "en-US";

  // turn the button back on when talking is over (or if it fails)
  speech.onend = enableButton;
  speech.onerror = enableButton;

  speechSynthesis.speak(speech);
}

// get a new joke, show it and say it
async function tellJoke() {
  // stop double clicks while we're busy
  button.disabled = true;

  try {
    const response = await fetch(apiUrl); // make a request for a joke
    const data = await response.json(); //make the answer into JS object

    // some jokes come in two parts, some in one
    let joke;
    if (data.type === "twopart") {
      joke = data.setup + " " + data.delivery;
    } else {
      joke = data.joke;
    }

    // if the API sent back an error, there's no joke to read
    if (!joke) {
      throw new Error("No joke found");
    }

    jokeText.textContent = joke;
    speak(joke);
  } catch (error) {
    // usually this means the internet is down
    console.log(error);
    jokeText.textContent = "Oops, no joke this time. Please try again.";
    enableButton();
  }
}

// run tellJoke when the button is clicked
button.addEventListener("click", tellJoke);
