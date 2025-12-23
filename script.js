let a = document.getElementById("inputA");
let b = document.getElementById("inputB");
const gate = document.getElementById("gate");
const output= document.getElementById("output");
const outputButton = document.getElementById("outputButton");

function AND(){
  if(a.value === '1' && b.value === '1'){
    output.innerText = '1';
  } else {
    output.innerText = '0';
  }
}

function OR(){
  if(a.value === '1' || b.value === '1'){
    output.innerText = '1';
  } else {
    output.innerText = '0';
  }
}

function NOT(){
  if(a.value === '0'){
    output.innerText = '1';
  } else {
    output.innerText = '0';
  }
}

function test() {
  if (gate.value === "AND"){
    AND();
  } else if (gate.value === "OR"){
    OR();
  } else if (gate.value === "NOT"){
    NOT();
  }
}

gate.addEventListener("change", function(){
  if (gate.value === "NOT"){
    document.querySelector(".inputB").style.display = "none";
    test();
  } else {
    document.querySelector(".inputB").style.display = "inline-block";
    test()
  }
});
a.addEventListener("change", test);
b.addEventListener("change", test);








