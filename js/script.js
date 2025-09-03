document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = 
    document.querySelector(".menu-toggle");
    const navMenu =
    document.querySelector(".nav-menu");

    menuToggle.addEventListener("click", function() {
        navMenu.classList.toggle("show");
})

document.addEventListener("click", function (event) {
    if (!menuToggle.contains(event.target) &&!
navMenu.contains(event.target)) {
    navMenu.classList.remove("show");
}
})

const navLinks = navMenu.querySelectorAll("a")

navLinks.forEach(link => {
    link.addEventListener("click", function(e) {
        if (this.getAttribute("href").startsWith("#")) {
            e.preventDefault();
            const targetId = this.getAttribute("href").substring(1);
            const targetSection = 
            document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: "smooth"});
            }
            navMenu.classList.remove("show");
        }
    });
    });
});