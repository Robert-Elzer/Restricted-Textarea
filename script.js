//Get elements:

const message = document.getElementById("text");
const counter = document.getElementById("count");

//Listen for input
message.addEventListener("input", ()=>{
    counter.innerText = message.value.length;
})