/* Developer: Kayla Hunter (KNH)
Project: Barbershop Website
Goal: To create a functioning website with interactive behaviors and dynamic abilities
*/

// ---- DOM Elements ----
// Purpose: Find the HTML elements that JavaScript needs to update or control
// Logic: getElementsById returns the matching element or null if it is not on the page
const yearEl = document.getElementById("year");
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const ctaBtn = document.getElementById("ctaBtn");
const callBtn = document.getElementById("callBtn");
const phoneLink = document.getElementById("phoneLink");
const heading = document.getElementById("heroHeading")
const featureGrid = document.getElementById("featureGrid");

// ----- Services Array -----
// Purppose: Keep the service information separate from the HTML structure.
// Logic Each object represents one service. the renderer reads its title, text. and image.
const services = [
  {
    title: "Classic Haircut",
    text: "Timeless cuts with modern precision tailored to your style.",
    image: "assets/images/feature-1.jpg",
  },
  {
    title: "Beard Trim",
    text: "Shape and line-up your beard, for a clean, sharp finish.",
    image: "assets/images/feature-2.jpg",
  },
  {
    title: "Straight Razor Shave",
    text: "Hot towel treatment with a smooth traditional shave.",
    image: "assets/images/feature-3.jpg",
  },
];
/*
    console.log(services[0].title);
    console.log(services[1].image);
*/

// ---- Helpers / Functions ----
// Purpose: Update the copyright year without requiring an annual manual edit.
// Logic: Date gets the current date; getFullYear returns its four-digit year.
const setCurrentYear = () => {
    const now = new Date();
    if (yearEl) {
    yearEl.textContent = now.getFullYear();
    }
};
// Purpose: Track whether the mobile menu is currently open.
// Logic Add or remove the is-open class; css controls whether the panel is visible.
let isMenuOpen = false;
const toggleMobileMenu = () => {
    if (!mobileMenu) return;
    if (isMenuOpen === false) {
        mobileMenu.classList.add("is-open");
        isMenuOpen =  true;
    } else {
        mobileMenu.classList.remove("is-open");
        isMenuOpen = false;
    }
};
// Purpose: Close the mobile menu after a visitor selects a navigation link.
// Logic: Remove is-open and reset the state variable to false.
const closeMobileMenu = () => {
    if (!mobileMenu) return;
    mobileMenu.classList.remove("is-open");
    isMenuOpen = false;
};
// Purpose: Provide one reusable wau to change the main hero heading.
// Logic: The function receives newText as a parameter and places it in the heading.
const updateHeadingText = (newText) => {
    if (!heading) return;
    heading.textContent = newText;
};

// ---- Event Listeners ----
// Purpose: Run the page setup after this script is loaded.
// Logic: the script is placed at the end of the body.
setCurrentYear();
// Purpose: Open or close the mobile navigation when the hamburger button is clicked.
// Logic: A click event calls the toggle function; the function changes the CSS class.
if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        toggleMobileMenu();
    });
}
// 3) Close mobile menu when a mobile link is clicked (event delegation)
// Logic: One listener on the menu checks whether the clicked target is an anchor.
if (mobileMenu) {
    mobileMenu.addEventListener("click", (event) => {
        // If they clicked on a <a> inside the menu, close it
        if (event.target.tagName === "A") {
            closeMobileMenu();
        }
    });
}
// Purpose: Give the Book Now button a visible response while booking is not connected.
// Logic: Clicking the button sends a new message to the reusable heading function.
if (ctaBtn) {
    ctaBtn.addEventListener("click", () => {
        updateHeadingText("Booking coming next - great choice!");
    });
}
// Purpose: Show the footer phone number when the visitor clicks Call Us.
// Logic: Read the phone text when available; otherwise show a fallback message.
if (callBtn) {
    callBtn.addEventListener("click", () => {
        // If you later set phoneLink to href to tel:, this will work perfectly
        //For now this is a beginner-friendly placeholder
        if (phoneLink) {
            updateHeadingText("Call us at" + phoneLink.textContent);
        } else {
      updateHeadingText("Call feature coming next!");
    }
    });
}

// ---- Rendering features using forEach ----
// Purpose: Build the service cards from the services array and add them to the page.
// Logic: forEach visits each service object; createElement builds the card; appendChild adds it
const renderFeatures = () => {
    if (!featureGrid) return; // Checks if the target (featureGrid) container is missing and if it is stop before trying to use the code 
    
    featureGrid.innerHTML = "";

    services.forEach((service) => {
        const card = document.createElement("article");
        card.classList.add("feature-card");

        // The template literal inserts the current service objects values into the card markup.
        card.innerHTML = ` <img src="${service.image}" alt="${service.title}" class="feature-img" /> <h3 class="feature-title">${service.title}</h3> <p class="feature-text">${service.text}</p> `;

        featureGrid.appendChild(card);   
    })
};
// Purpose: Start rendering the service cards when the script runs.
// Logic: Calling the function executes the loop and fills the empty feature-grid element.
renderFeatures();   // this calls features rendered 
