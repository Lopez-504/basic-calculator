// CALCULATOR PROGRAM

// get the display element from the html
const display = document.getElementById('display');  

function appendToDisplay(input){
    display.value += input;         //append the clicked btn
}

function clearDisplay(){
    display.value = '';
}

// kind of cheating but anyway
// note: eval is prone to errors
function calculate(){
    try{
    display.value = eval(display.value);
    }
    catch(error){
        display.value = "I'm broken :("
    }
}