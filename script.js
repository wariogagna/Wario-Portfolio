// Mobile navigation
const menuToggle =
document.getElementById("menuToggle");
const navLinks = 
document.getElementById("navLinks");
menuToggle.addEventListener("click", function 
    () {
        navLinks.classList.toggle("show");
    });
// Close menu after clicking a navigation link
document.querySelectorAll(".nav-Links a").forEach(function (link) {
    link.addEventListener("click", function () 
{
    navLinks.classList.remove("show");
});
});
// Project filtering
const filterButtons =
document.querySelectorAll(".filter.btn");
const projectCards = 
document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function
    () {
        //Remove active class  from all
button
    filterButtons.forEach(function (btn) 
{
btn.classList.remove("active");
});
// activated selected button
button.classList.add("active");
const category = 
button.getAttribute("data-filter");
projectCards.forEach(function (card)
{
    const projectCategory = 
    card.getAttribute("data-category");
    if (category === "all" || 
        category === projectCategory) {
            card.computedStyleMap.display = "block";
        } else {
            card.computedStyleMap.display = "none";
        }
    });
  });
});
// FAQ accordion
const faqQuestions = 
document.querySelectorAll(".faq-question");
faqQuestions.forEach(function (question) {
    question.addEventListener("click",
fuction () {
    constanswer = 
question.nextElementSiblings;
question.classList.toggle("active");
answer.classList.toggle("show");
   });
});
// contact form validation
const contactForm =
document.getElementById("contactForm");
contactForm.addEventListener("submit",
    function (event) {
        event.preventDefault();
        const name = 
document.getElementById("name").value.trim();
const email = 
document.getElementById("email").value.trim();
const message = 
document.getElementById("message").value.trim();
// Check my fields
if (name === "" || email === "" || 
    message === "") {
        alert("Please fill in all fields.");
        return;
    }
//check email format
if (!email.includes("@") || !
email.includes(".")) {
    alert("Please enter a valid email address.");
    return;
}
// Display confirmation
alert("message sent successfully!");
// Clear form
contactForm.reset();
});