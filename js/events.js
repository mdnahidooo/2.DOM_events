console.log("Events connected")



// -- option 2 for click event handler --
function makeYellow() {
    document.body.style.backgroundColor = 'yellow';
}

function makeRed() {
    document.body.style.backgroundColor = 'red';
}


// Option:3 get element by id and set onclick
const btnMakeBlue = document.getElementById('btn-make-blue');
//    console.log(btnMakeBlue)
btnMakeBlue.onclick = function btnMakeBlue() {
    document.body.style.backgroundColor = 'blue';
}



// Option 3 different version
const btnMakePurple = document.getElementById('btn-make-purple');
//   console.log(btnMakePurple)
btnMakePurple.onclick = makePurple;

function makePurple() {
    document.body.style.backgroundColor = 'purple';
}