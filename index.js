/*** Dark Mode ***
  
  Purpose:
  - Use this starter code to add a dark mode feature to your website.

  When To Modify:
  - [ ] Project 5 (REQUIRED FEATURE) 
  - [ ] Any time after
***/

let themeButton = document.getElementById("theme-button");

const toggleDarkMode = () => {
  document.body.classList.toggle("dark-mode");
}

themeButton.addEventListener("click", toggleDarkMode);


/*** Form Handling ***
  
  Purpose:
  - When the user submits the RSVP form, the name and state they 
    entered should be added to the list of participants.

  When To Modify:
  - [ ] Project 6 (REQUIRED FEATURE)
  - [ ] Project 6 (STRETCH FEATURE) 
  - [ ] Project 7 (REQUIRED FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/

const form = document.getElementById('rsvp-form');
let count = 3;

const addParticipant = (event, person) => {
  let name = document.getElementById('name').value;
  let state = document.getElementById('state').value;
  let email = document.getElementById('email').value;

  const newParticipant = document.createElement('p');
    
  newParticipant.textContent = "🐾 " + name + " from " + state + " is joining the paw-ty!";
    
  const participantsDiv = document.querySelector('.rsvp-participants');
  
  participantsDiv.appendChild(newParticipant);

  const num = document.getElementById('rsvp-count');
  num.remove('rsvp-count');
  count += 1;

  const newCount = document.createElement('p');
  newCount.id = 'rsvp-count';
  newCount.textContent = "😻 " + count + " people have pounced on the invite!";
  participantsDiv.appendChild(newCount);
}




/*** Form Validation ***
  
  Purpose:
  - Prevents invalid form submissions from being added to the list of participants.

  When To Modify:
  - [ ] Project 7 (REQUIRED FEATURE)
  - [ ] Project 7 (STRETCH FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/

const validateForm = () => {
  let containsErrors = false;
  var rsvpInputs = document.getElementById("rsvp-form").elements;
  let person = {
      name: rsvpInputs[0].value,
      state: rsvpInputs[1].value,
      email: rsvpInputs[2].value
  }

  for (let i = 0; i < rsvpInputs.length - 1; i++) {
      const currInput = rsvpInputs[i].value;

      if (currInput.length < 2) {
          containsErrors = true;
          rsvpInputs[i].classList.add("error");
          
      } 
      else {
          rsvpInputs[i].classList.remove("error");
      }
  }     

  if (!containsErrors) {
    addParticipant(person);
    toggleModal(person);
    for (let i = 0; i < rsvpInputs.length - 1; i++) {
      rsvpInputs[i].value = "";
    }
  }   
  event.preventDefault();
}

form.addEventListener("submit", validateForm);


/*** Animations [PLACEHOLDER] [ADDED IN UNIT 8] ***/

/*** Modal ***
  
  Purpose:
  - Use this starter code to add a pop-up modal to your website.

  When To Modify:
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Project 9 (STRETCH FEATURE)
  - [ ] Any time after
***/
var modal = document.querySelector("#success-modal");
var modalContent = document.querySelector("#modal-text");
const toggleModal = (person) => {    
  modal.style.display = "flex";

  modalContent.textContent = "Pawsitively confirmed! \n\n Thanks for RSVP’ing, " + person.name + "! You’re now part of the pack – see you there! No ruff excuses!";
  modalContent.style.whiteSpace = 'pre-line';

  let intervalId = setInterval(animateImage, 500);
  setTimeout(() => {
    modal.style.display = "none";
    clearInterval(intervalId);
  }, 5000);
}

var rotateFactor = 0;
var modalImage = document.querySelector("#modal-img");

const animateImage = () => {
  if (rotateFactor == 0) {
    rotateFactor = 10;
  }
  else {
    rotateFactor = 0;
  }
  modalImage.style.transform = `rotate(${rotateFactor}deg)`;
}

var close = document.querySelector("#close-button");
const closeModal = () => {
  modal.style.display = "none";
}

close.addEventListener("click", closeModal);