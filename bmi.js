const cancel =document.getElementById('canl');
const clear =document.getElementById('clare');
const equal =document.getElementById('equalTo');
const button =document.querySelectorAll('button');
let inputWeight =document.getElementById('input1')
let inputheight =document.getElementById('input2')
let inputResult =document.getElementById('input3')




let activeInput=inputWeight
 inputWeight.addEventListener("focus",() =>{
 activeInput=inputWeight
 })

 
 inputheight.addEventListener("focus",() =>{
 activeInput=inputheight
 })

button.forEach((button) => {
    button.addEventListener('click',() => {
        if(button.textContent ==='=')return;
        if(button.textContent ==='Clear')return;
        if(button.textContent ==='cancel')return;
        const value = button.textContent;
        if(activeInput=== inputWeight){

            inputWeight.value+=value;
        }
        else{
            inputheight.value+=value
        }


    })
})

equal.addEventListener('focus',() => {
    activeInput=inputResult;
let result = inputWeight.value / (inputheight.value * inputheight.value);
inputResult.value=result;
console.log('hope')

inputWeight.value='';
inputheight.value='';
})

clear.addEventListener('click',() => {
    if(activeInput===inputWeight){
        inputWeight.value='';
    }else if(activeInput===inputheight){
        inputheight.value='';
    }else{
        inputResult.value='';
    } 
    console.log('cancel')
})
cancel.addEventListener('click',() => {
        if(activeInput===inputWeight){
        inputWeight.value=inputWeight.value.slice(0,-1);
    }else if(activeInput===inputheight){
        inputheight.value=inputheight.value.slice(0,-1);
    }else{
        inputResult.value=inputResult.value.slice(0,-1);
    }
})