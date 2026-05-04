let display=document.getElementById("display");
function clearDisplay(){
    display.value="";
}
function appendValue(value){
    display.value+=value;
}
function deleteLast(){
    display.value=display.value.slice(0,-1);
}
function calculate(){
    try{
        let expression=display.value;
        expression=expression.replace(/(\d+)%/g,"$1/100");
        display.value=eval(expression);
    }catch{
        display.value="Error";
    }
}