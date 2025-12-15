


const container = document.querySelector('.container');
const containerSize = 928;

function defaultContainer(){
    for(row =0; row < 16; row++){
        for(col=0; col <16; col++){
            const etchBox = document.createElement("span");
            etchBox.style.width = "58px";
            etchBox.style.height = "58px";
            container.appendChild(etchBox);
        }
    }

    let boxes = document.querySelectorAll(".container > span");
    for(i =0; i < boxes.length; i++){    
        boxes[i].addEventListener("mouseover", (event) => event.target.style.backgroundColor = randomColor());
    }
}

defaultContainer();


function alternativeContainer(){    

    let userInput = prompt("Please enter how many boxes a side you want.","");

    if(userInput > 100){
        return;
    }
    container.innerHTML = '';
    let customSize = containerSize/userInput;
    for(row =0; row < userInput; row++){
        for(col=0; col < userInput; col++){
            const etchBox = document.createElement("span");
            etchBox.style.width = `${customSize}px`;
            etchBox.style.height = `${customSize}px`;
            container.appendChild(etchBox);
        }
    }

    let boxes = document.querySelectorAll(".container > span");
    for(i =0; i < boxes.length; i++){    
        boxes[i].addEventListener("mouseover", (event) => event.target.style.backgroundColor = randomColor());
    }

}

function randomColor(){
    return 'hsla(' + (Math.random() * 360) + ', 100%, 50%, 1)';
}