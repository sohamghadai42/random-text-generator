let btn = document.querySelector("button");
let arr = ["hi guys", "kya haal chal", "Padhlee", "js is love", "mehnat kroo", "AI job kha jayega", "sheryians coding school"];
let body = document.querySelector("body");

btn.addEventListener("click", function(){
    let h1 = document.createElement('h1');
    let a = Math.floor(Math.random()*arr.length);
    let x = Math.random()*80;
    let y = Math.random()*80;
    let rot = Math.random()*360;
    let scl = Math.random()*3;
    h1.innerHTML = arr[a];
    h1.style.color = "white";
    h1.style.position = "absolute";
    h1.style.top = y+"%";
    h1.style.left = x+"%";
    h1.style.rotate = rot+"deg";
    h1.style.scale = scl;
    body.appendChild(h1);
})