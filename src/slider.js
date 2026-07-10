"use strict";
const dataSliderPrincipal = document.querySelectorAll("[data-slider-principal]");
const dataSliderTransform = document.querySelector("[data-slider-transform]");
const dataNavSliderItem = document.querySelectorAll("[data-nav-slider-item]");
const dataPrevBtn = document.querySelector("[data-prev-btn]");
const dataNextBtn = document.querySelector("[data-next-btn]");
let indexImgAtual = 0;
dataNavSliderItem[0].classList.add("on");
dataSliderPrincipal[0].classList.add("on");
dataNavSliderItem.forEach((item, index) => {
    if (item instanceof HTMLElement) {
        item.addEventListener("click", () => {
            if (dataNavSliderItem) {
                removerTodasAsClasses(Array.from(dataNavSliderItem));
            }
            if (dataSliderPrincipal) {
                removerTodasAsClasses(Array.from(dataSliderPrincipal));
            }
            indexImgAtual = index;
            if (dataNavSliderItem[index] instanceof HTMLElement) {
                addClassElements(dataNavSliderItem[index]);
            }
            if (dataSliderPrincipal[index] instanceof HTMLElement) {
                console.log("data-slider-principal");
                addClassElements(dataSliderPrincipal[index]);
            }
            if (dataSliderPrincipal[index] instanceof HTMLElement) {
                const distancia = dataSliderPrincipal[index].getBoundingClientRect().left;
                if (dataSliderTransform instanceof HTMLElement) {
                    dataSliderTransform.style.transform += `translateX(${-distancia}px)`;
                }
            }
        });
    }
});
function removerTodasAsClasses(elements) {
    elements.forEach((item) => {
        if (item instanceof HTMLElement) {
            item.classList.remove("on");
        }
    });
}
function addClassElements(elements) {
    if (elements instanceof HTMLElement) {
        elements.classList.add("on");
    }
}
function clickItemImg() {
    if (dataNavSliderItem) {
        dataSliderPrincipal.forEach((item) => {
            if (item instanceof HTMLElement) {
                item.addEventListener("click", (e) => {
                    const posicaoClickX = e.clientX;
                    if (posicaoClickX > 450) {
                        nextImage();
                    }
                    else {
                        prevImage();
                    }
                });
            }
        });
    }
}
clickItemImg();
function nextImage() {
    if (indexImgAtual < 5) {
        indexImgAtual++;
        if (dataSliderTransform instanceof HTMLElement) {
            const distancia = dataSliderPrincipal[indexImgAtual].getBoundingClientRect().left;
            dataSliderTransform.style.transform += `translateX(${-distancia}px)`;
        }
        removerTodasAsClasses(Array.from(dataNavSliderItem));
        if (dataNavSliderItem[indexImgAtual] instanceof HTMLElement) {
            addClassElements(dataNavSliderItem[indexImgAtual]);
        }
        removerTodasAsClasses(Array.from(dataSliderPrincipal));
        if (dataSliderPrincipal[indexImgAtual] instanceof HTMLElement) {
            addClassElements(dataSliderPrincipal[indexImgAtual]);
        }
    }
    else {
        indexImgAtual = 6;
    }
}
function prevImage() {
    if (indexImgAtual <= 6) {
        indexImgAtual--;
        if (indexImgAtual >= 0) {
            if (dataSliderTransform instanceof HTMLElement) {
                const distancia = dataSliderPrincipal[indexImgAtual].getBoundingClientRect().left;
                dataSliderTransform.style.transform += `translateX(${-distancia}px)`;
            }
            removerTodasAsClasses(Array.from(dataNavSliderItem));
            if (dataNavSliderItem[indexImgAtual] instanceof HTMLElement) {
                addClassElements(dataNavSliderItem[indexImgAtual]);
            }
            removerTodasAsClasses(Array.from(dataSliderPrincipal));
            if (dataSliderPrincipal[indexImgAtual] instanceof HTMLElement) {
                addClassElements(dataSliderPrincipal[indexImgAtual]);
            }
        }
        else {
            indexImgAtual = 0;
        }
    }
}
dataNextBtn?.addEventListener("click", nextImage);
dataPrevBtn?.addEventListener("click", prevImage);
