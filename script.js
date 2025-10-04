
// Auto update year
document.getElementById("year").textContent = new Date().getFullYear();

// Simple fade-in animation on scroll
const sections = document.querySelectorAll('.section');

const options = {
  threshold: 0.2
};

const observer = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, options);

sections.forEach(section => {
  observer.observe(section);
});
let selectedRating = 0;

// Handle star selection
document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll("#stars span").forEach(star => {
    star.addEventListener("click", function() {
      selectedRating = this.dataset.value;
      document.querySelectorAll("#stars span").forEach(s => s.classList.remove("active"));
      for (let i = 0; i < selectedRating; i++) {
        document.querySelectorAll("#stars span")[i].classList.add("active");
      }
    });
  });
});

// Submit review
function submitReview() {
  const comment = document.getElementById("comment").value;
  if (selectedRating === 0 || comment.trim() === "") {
    alert("Please select a rating and write a comment.");
    return;
  }

  const reviews = document.getElementById("reviews");
  const reviewCard = document.createElement("div");
  reviewCard.classList.add("review-card");
  reviewCard.innerHTML = `<p>${"★".repeat(selectedRating)}</p><p>${comment}</p>`;
  reviews.appendChild(reviewCard);

  // Reset
  document.getElementById("comment").value = "";
  document.querySelectorAll("#stars span").forEach(s => s.classList.remove("active"));
  selectedRating = 0;
}
