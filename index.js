let userName;
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const counterLbl = document.getElementById("counterLbl");
let count = 0;



increaseBtn.onclick = function(){
    count++;
    counterLbl.textContent = count;
}
decreaseBtn.onclick = function(){
    count--;
    counterLbl.textContent = count;
}
resetBtn.onclick = function(){
    count = 0;
    counterLbl.textContent = count;
}
document.getElementById("buttonBtn").onclick = function(){
    userName = document.getElementById("userNameLbl").value;
    document.getElementById("h1").textContent =`fuck you ${ userName }`;
}

