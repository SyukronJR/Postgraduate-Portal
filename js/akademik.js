const carou = document.querySelector(".carou");
const btnArrow = document.querySelectorAll(".wrapper i");
const firstCard = carou.querySelector(".card-rps").offsetWidth;
const carouChildrens = [...carou.children];

let isDragging = false , startX, startScrollLeft;
let cardPerView = Math.round(carou.offsetWidth / firstCard);

carouChildrens.slice(-cardPerView).reverse().forEach(card => {
    carou.insertAdjacentHTML("afterbegin", card.outerHTML);
})

carouChildrens.slice(0, cardPerView).forEach(card => {
    carou.insertAdjacentHTML("beforeend", card.outerHTML);
})

btnArrow.forEach (btn => {
    btn.addEventListener("click", () => {
        carou.scrollLeft += btn.id === "left" ? - firstCard : firstCard;
    })
});

const dragStart = (e) => {
    isDragging = true;
    carou.classList.add("dragging");
    startX = e.pageX
    startScrollLeft = carou.scrollLeft;
}

const dragging = (e) => {
    if(!isDragging) return;
    carou.scrollLeft = startScrollLeft - (e.pageX - startX);
}

const dragStop = () => {
    isDragging = false;
    carou.classList.remove("dragging");
}

const infiniteScroll = () => {
    if(carou.scrollLeft === 0) {
        carou.classList.add("no-transisi");
        carou.scrollLeft = carou.offsetWidth - (2 * carou.offsetWidth);
        carou.classList.remove("no-transisi");
    }
    else if(Math.ceil(carou.scrollLeft)=== carou.scrollWidth - carou.offsetWidth){
        carou.classList.add("no-transisi");
        carou.scrollLeft = carou.offsetWidth;
        carou.classList.remove("no-transisi");
    }
}

carou.addEventListener("mousemove", dragging);
carou.addEventListener("mousedown", dragStart);
document.addEventListener("mouseup", dragStop);
carou.addEventListener("scroll", infiniteScroll);