
// ===================================
// THRIVENI K M - PORTFOLIO JAVASCRIPT
// ===================================


// 1. MOBILE NAVIGATION MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';

});


// 2. CLOSE MENU WHEN CLICKING NAVIGATION LINKS

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

    });

});


// 3. AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// 4. BACK TO TOP BUTTON

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// 5. CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("visitorName").value.trim();

    const email = document.getElementById("visitorEmail").value.trim();

    const message = document.getElementById("visitorMessage").value.trim();

    const formNote = document.getElementById("formNote");


    // CHANGE THIS TO YOUR EMAIL ADDRESS

    const yourEmail = "yourmail@gmail.com";


    // VALIDATION

    if (!name || !email || !message) {

        formNote.textContent = "Please fill in all fields.";

        return;

    }


    // CREATE EMAIL SUBJECT

    const subject = encodeURIComponent(
        "Portfolio Contact from " + name
    );


    // CREATE EMAIL MESSAGE

    const body = encodeURIComponent(

        "Name: " + name +

        "\nEmail: " + email +

        "\n\nMessage:\n" + message

    );


    // OPEN EMAIL APPLICATION

    const mailtoLink =
        `mailto:${yourEmail}?subject=${subject}&body=${body}`;


    formNote.textContent =
        "Opening your email application...";

    window.location.href = mailtoLink;

});


// ===================================
// END OF PORTFOLIO JAVASCRIPT
// ===================================
