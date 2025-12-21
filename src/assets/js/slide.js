let sliders = document.querySelectorAll(".mySlide");
let index=0;

console.log(sliders.length)

function slide(i){
    let j
    for(j=0; j<sliders.length; j++){
        sliders[j].style.display = "none";
    }

    sliders[i].style.display = "block";
}

function nextSlide(){
    index = (index+1)% sliders.length;
    slide(index);
}

setInterval(nextSlide, 2000);