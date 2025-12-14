let switchBtn = document.getElementById("themeBtn");
let bodyTag = document.body;

switchBtn.addEventListener("click", function() {
    bodyTag.classList.toggle("darkTheme");

    if (bodyTag.classList.contains("darkTheme")) {
        switchBtn.innerText = "☀️";
    } else {
        switchBtn.innerText = "🌙";
    }
});

let burger = document.getElementById("burgerBtn");
let menu = document.getElementById("mobileMenu");

if (burger) {
    burger.addEventListener("click", function() {
        menu.classList.toggle("active");
    });
};

let cartTxt = document.querySelector(".btnKosh p");
let orderBtn = document.querySelectorAll(".grid button");
let count = 0;

orderBtn.forEach(function(btn) {
    btn.addEventListener("click", function() {
        count = count + 1;

        cartTxt.innerText = "Кошик: " + count;
    });
});

let order = document.querySelector(".order");
let dizzaList = document.querySelector(".grid");

if (order) {
    order.addEventListener("click", function() {
        dizzaList.scrollIntoView({behavior: "smooth"});
    });
}

