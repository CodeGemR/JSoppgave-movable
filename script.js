const button = document.getElementById(`run-Away`);

let x = 10;
let y = 81;
const step = 10;
const keyMap = {
    ArrowUp: [0, -step],
    ArrowDown: [0, step],
    ArrowLeft: [-step, 0],
    ArrowRight: [step, 0],
};
document.addEventListener(`keydown`, (e) => {
    const move = keyMap[e.key];
    if(!move) return;
    x += move[0];
    y += move[1];
    button.style.left = x + "px";
    button.style.top = y + "px"; 
    const maxX = window.innerWidth - button.offsetWidth;
    const maxY = window.innerHeight - button.offsetHeight;
    x = Math.max(0, Math.min(x,maxX));
    y = Math.max(0, Math.min(y,maxY));
});

document.addEventListener(`click`, (e) => {
    const moveClick = button.getBoundingClientRect();
    x = e.clientX - moveClick.width / 2;
    y = e.clientY - moveClick.height / 2;
    const maxX = window.innerWidth - button.offsetWidth;
    const maxY = window.innerHeight - button.offsetHeight;
    x = Math.max(0, Math.min(x,maxX));
    y = Math.max(0, Math.min(y,maxY));
    button.style.left = x + "px";
    button.style.top = y + "px";
});

let clickValue = 0;
let activated = false;

button.addEventListener(`click`, () => {
    if(activated) return;
    clickValue++;
    if(clickValue === 1){
        button.textContent = "stop clicking me"
    }else if(clickValue === 2){
        button.textContent = "i said stop!"
    }else if(clickValue === 3){
        activated = true;
        button.textContent = "fine, now you can't click me at all"
    }   
})

button.addEventListener(`mouseover`, (e) => {
    if(!activated) return;
    let x = Math.random() * (window.innerWidth - button.offsetWidth);
    let y = Math.random() * (window.innerHeight - button.offsetHeight);
    button.style.left = `${x}px`;
    button.style.top = `${y}px`;
});