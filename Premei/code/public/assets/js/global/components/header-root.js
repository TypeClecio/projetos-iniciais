import { manipulateBySelector } from "../elements.js";
import { settings } from "../standards.js";

const headerRoot = ({ link, title, breadcrumb }) => {
  manipulateBySelector("#header-root", {
    content: `
      <a id="return-link" href="${link || "/"}">
        <button id="return-page">
          <i class="fa-solid fa-arrow-left"></i>
        </button>
      </a>

      <div id="header-details">
        <h1 id="raffle-title">${title || settings?.raffleName}</h1>

        <span>${breadcrumb || "..."}</span>
      </div>
    `,
  });
};

export default headerRoot;
