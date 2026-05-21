const signRight = document.querySelector(".signRight");
const signLeft = document.querySelector(".signLeft");
const createRight = document.querySelector(".createRight");
const createLeft = document.querySelector(".createLeft");

const signUpBtn = document.querySelector(".signRight button");
const signInBtn = document.querySelector(".createLeft button");

console.log(signInBtn);

signUpBtn.addEventListener("click", () => {
    signLeft.classList.add("hide");
    signRight.classList.add("hide");
    createRight.classList.add("show");
    createLeft.classList.add("show");
});

signInBtn.addEventListener("click", () => {
    console.log("Clicked");
    signLeft.classList.remove("hide");
    signRight.classList.remove("hide");
    createRight.classList.remove("show");
    createLeft.classList.remove('show');
});