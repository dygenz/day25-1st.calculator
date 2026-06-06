const numBtn = document.querySelectorAll(".num-button")
const display = document.querySelector("#display")


numBtn.forEach(function(button){
    button.addEventListener("click" ,function(){
       display.value += button.textContent
    });
    
});

const clearBtn = document.querySelector(".clear-btn")

clearBtn.addEventListener("click", function(){
    display.value = ""
})

const resultBtn = document.querySelector(".result-btn")

resultBtn.addEventListener("click" , function(button){
    display.value = eval(display.value)
})