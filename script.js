// document.getElementById("orderNowBtn").addEventListener("click", () => {
//   document.getElementById("orderForm").style.display = "block";
//   window.scrollTo(0, document.body.scrollHeight);
// });

// // Handle form submit
// document.getElementById("artOrderForm").addEventListener("submit", (e) => {
//   e.preventDefault();

//   alert("Your order has been placed! Radhika will contact you soon.");
  
//   // Redirect to Google Form
//   window.location.href = "https://docs.google.com/forms/d/e/your-form-id/viewform";
// });


document.getElementById("orderNowBtn").addEventListener("click", () => {
  // Replace with your actual Google Form link
  window.open("https://docs.google.com/forms/d/e/1FAIpQLScilY1xbHbK4vEXMk1b9s-6S_CkvoE1h8o5glVPTAwrQc1FrA/viewform", "_blank");
});

document.getElementById("orderyours").addEventListener("click", () => {
  // Replace with your actual Google Form link
  window.open("https://docs.google.com/forms/d/e/1FAIpQLScilY1xbHbK4vEXMk1b9s-6S_CkvoE1h8o5glVPTAwrQc1FrA/viewform", "_blank");
});

const leftArrow = document.querySelector(".left-arrow");
const rightArrow = document.querySelector(".right-arrow");
const artGrid = document.querySelector(".art-grid");

leftArrow.addEventListener("click", () => {
  artGrid.scrollBy({ left: -300, behavior: "smooth" });
});

rightArrow.addEventListener("click", () => {
  artGrid.scrollBy({ left: 300, behavior: "smooth" });
});
