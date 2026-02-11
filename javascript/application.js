// //////////////
// 1. Vanilla JS
// //////////////
// 0. select the element(s)
// const clickBtn = document.querySelector("#clickme");
// const resetBtn = document.querySelector("#reset");
// console.log(clickBtn, resetBtn);
// 1. add the event listener
// clickBtn.addEventListener("click", (event) => {
//   event.currentTarget.disabled = true;
//   event.currentTarget.innerText = "Carlos";
//   resetBtn.classList.remove("d-none");
// });
// resetBtn.addEventListener("click", (event) => {
//   clickBtn.disabled = false;
//   clickBtn.innerText = "Click me!";
//   resetBtn.classList.add("d-none");
// });

// //////////////
// 2. Stimulus 101
// //////////////

import { Application, Controller } from "@hotwired/stimulus";
window.Stimulus = Application.start();

// custom controllers that we created and telling Stimulus to register them
import DisableButtonController from "./controllers/disable_button_controller.js";
import SearchMoviesController from "./controllers/search_movies_controller.js";
// "disable-button" is the name of the controller we use in the HTML
Stimulus.register("disable-button", DisableButtonController);
Stimulus.register("search-movies", SearchMoviesController);

// C - Controllers -> define the HTML we need / surround all of the HTML that we need
// A - Actions.    -> replace the eventListener
// T - Targets.    -> replace the querySelector
// -----------
// V - Value       -> pass data into the controller
