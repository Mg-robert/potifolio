document.addEventListener("DOMContentLoaded", function () {

function calculateLoan(){
let amount=parseFloat(document.getElementById("amount")?.value);
let interest=parseFloat(document.getElementById("interest")?.value);
let months=parseFloat(document.getElementById("months")?.value);

if(isNaN(amount)||isNaN(interest)||isNaN(months)){
alert("Please fill all fields");
return;
}

let monthlyInterest=(interest/100)/12;

let payment=(amount*monthlyInterest)/(1-Math.pow(1+monthlyInterest,-months));

document.getElementById("result").innerText=
"Monthly Payment: "+payment.toFixed(2)+" RWF";
}

window.calculateLoan=calculateLoan;

document.getElementById("contactForm")?.addEventListener("submit",function(e){
e.preventDefault();
alert("Message sent successfully!");
});

let year=document.getElementById("year");
if(year) year.innerText=new Date().getFullYear();

document.getElementById("menu-toggle")?.addEventListener("click",function(){
document.querySelector(".nav-links")?.classList.toggle("active");
});

});