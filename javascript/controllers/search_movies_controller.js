import { Controller } from "@hotwired/stimulus";
// require 'controller'

// class SearchMovies
export default class extends Controller {
  static targets = ["input", "list"];

  // connect will run when the JS sees the controller inside of the HTML
  // data-controller='search-movies'
  connect() {
    console.log("connected to movies!");
    // if i want to run some JS code on page load, i'll write it here.
  }

  search(event) {
    event.preventDefault();
    // we need get the text from the input
    const text = this.inputTarget.value;
    // create the url with the text from the user (https://www.omdbapi.com/?s=harry&apikey=adf1f2d7)
    const url = `https://www.omdbapi.com/?s=${text}&apikey=adf1f2d7`;
    // fetch with url
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        this.listTarget.innerHTML = "";
        // iterate over the results
        data.Search.forEach((movie) => {
          console.log(movie);
          const li = `<li class="list-group-item">
            <img src="${movie.Poster}" />
            <p>${movie.Title}</p>
          </li>`;
          // add them to the ul element
          this.listTarget.insertAdjacentHTML("beforeend", li);
        });
      });
  }
}
