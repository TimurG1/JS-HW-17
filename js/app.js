// 1
const button = document.querySelector(".button")
const text = document.querySelector(".text")

button.textContent = text.textContent

// 2
const img = document.querySelector(".img")
img.src =
    "https://images.pexels.com/photos/19573932/pexels-photo-19573932.jpeg";
  
// 3
const link = document.querySelector(".link")
link.href = "#"
const img1 = document.querySelector(".img1");
img1.alt = " building between trees"

// 4
const list = document.querySelector(".nav")
const firstChild = list.firstElementChild
firstChild.textContent = "1 2 3"