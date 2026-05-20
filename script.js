let drop = `<i class="fa-solid fa-angle-down"></i>`;
let wrapUp = `<i class="fa-solid fa-angle-up"></i>`;

let select = document.querySelector(".select");
let selectIcon = document.querySelector(".selectIcon");
let dropDown = document.querySelector(".dropDown");

select.addEventListener("click", () => {

    if (dropDown.style.visibility == "hidden") {
        dropDown.style.visibility = "visible";
        selectIcon.innerHTML = wrapUp;
    } else {
        dropDown.style.visibility = "hidden";
        selectIcon.innerHTML = drop;
    }
})

let selectText = document.querySelector(".selectArea");

let lists = document.querySelectorAll("li");

lists.forEach((option) => {
    option.addEventListener("click", () => {
        selectText.innerText = option.lastElementChild.innerText;
    })
})

