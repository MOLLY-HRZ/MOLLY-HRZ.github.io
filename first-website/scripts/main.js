const myheading = document.querySelector("h1");
myheading.textContent = "hello world";
const myImage = document.querySelector("img");

myImage.onclick = () => {
  const mysrc = myImage.getAttribute("src");
  if (mysrc == "images/touxiang.jpg") {
    myImage.setAttribute("src", "images/qianming.png");
  } else {
    myImage.setAttribute("src", "images/touxiang.jpg");
  }
};

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("please enter your name");
  localStorage.setItem("name", myName);
  if (!localStorage.getItem("name")) {
    setUserName();
  } else {
    const storeName = localStorage.getItem("name");
    myHeading.textContent = `Mozilla is cool, ${storeName}`;
  }
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `mozilla is cool,${myName}`;
  }
  myHeading.textContent = `mozilla is cool,${myName}`;
}

myButton.onclick = function () {
  setUserName();
};
