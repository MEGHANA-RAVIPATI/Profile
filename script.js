// Typing effect
const typingElement = document.getElementById('typing');
const text = "Hi, I'm Meghana Ravipati";
let index = 0;

function typeText() {
  if (index < text.length) {
    typingElement.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeText, 100);
  }
}
typeText();

// VanillaTilt initialization
VanillaTilt.init(document.querySelector(".photo-container"), {
  max: 25,
  speed: 400,
  glare: true,
  "max-glare": 0.5
});
