import { createApp } from "vue";
import App from "./App.vue";
import "./assets/main.css";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import {
  faFilm,
  faTv,
  faMusic,
  faGamepad,
  faBookOpen,
  faSun,
  faMoon,
  faArrowRight,
  faStar,
  faCalendarDays,
  faLayerGroup,
} from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faInstagram,
  faGoodreadsG,
  faTwitter,
  faLetterboxd,
  faBluesky,
} from "@fortawesome/free-brands-svg-icons";
library.add(
  faFilm,
  faTv,
  faMusic,
  faGamepad,
  faBookOpen,
  faSun,
  faMoon,
  faArrowRight,
  faStar,
  faCalendarDays,
  faLayerGroup,
  faGithub,
  faInstagram,
  faGoodreadsG,
  faTwitter,
  faLetterboxd,
  faBluesky,
);
const app = createApp(App);
app.component("font-awesome-icon", FontAwesomeIcon);
app.mount("#app");
