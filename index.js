const bill = document.getElementById("bill");
const people = document.getElementById("people");
const customTip = document.getElementById("customTip");

const tipButtons = document.querySelectorAll(".tip-btn");

const tipAmount = document.getElementById("tipAmount");
const totalAmount = document.getElementById("totalAmount");

const reset = document.getElementById("reset");

let tip = 0;

tipButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        tip = parseFloat(button.innerText);

        customTip.value="";

        calculate();

    });

});

customTip.addEventListener("input",()=>{

    tip = Number(customTip.value);

    calculate();

});

bill.addEventListener("input",calculate);
people.addEventListener("input",calculate);

function calculate(){

    let billValue = Number(bill.value);

    let peopleValue = Number(people.value);

    if(billValue<=0 || peopleValue<=0){

        tipAmount.innerHTML="$0.00";
        totalAmount.innerHTML="$0.00";

        return;

    }

    let totalTip = billValue * (tip/100);

    let tipPerPerson = totalTip / peopleValue;

    let totalPerPerson = (billValue + totalTip) / peopleValue;

    tipAmount.innerHTML = "$" + tipPerPerson.toFixed(2);

    totalAmount.innerHTML = "$" + totalPerPerson.toFixed(2);

}

reset.addEventListener("click",()=>{

    bill.value="";
    people.value="";
    customTip.value="";

    tip=0;

    tipAmount.innerHTML="$0.00";
    totalAmount.innerHTML="$0.00";

});