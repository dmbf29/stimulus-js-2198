import { Controller } from "@hotwired/stimulus";
// require 'controller'

// class DisableButton
export default class extends Controller {
  // if i want to use a target in the controller, i have to declare it
  static targets = ["reset", "clickMe"];
  // to use a target => this.nameTarget / this.nameTargets
  static values = {
    message: String,
  };

  // connect will run when the JS sees the controller inside of the HTML
  // data-controller='disable-button'
  connect() {
    // console.log(this.resetTarget);
    // if i want to run some JS code on page load, i'll write it here.
  }

  disable(event) {
    event.currentTarget.disabled = true;
    event.currentTarget.innerText = this.messageValue;
    this.resetTarget.classList.remove("d-none");
  }

  reset(event) {
    this.clickMeTarget.disabled = false;
    this.clickMeTarget.innerText = "Click me!";
    event.currentTarget.classList.add("d-none");
  }
}
