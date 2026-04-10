// body mai kuch bhi change ya manipulate krna dom manipulation hai

// selection change event

// for selection
// document.getElementById
// document.getElementsByClassName
// document.getElementsByTagName

// id
// var abcd = document.querySelector('#abcd');

// // class 
// var cls = document.querySelector('.abcd')

// // tag
// var h3 = document.querySelector("h3")

// var btn = document.querySelector('button')

// btn.textContent += " starting"

// changing the html using javascript
// var h1 = document.querySelector('h1');
// h1.classList.add('makeitred');

// Creating element using js
// var h1 = document.createElement('h1');
// h1.textContent = "hey";
// h1.classList.add("makeitred");

// document.querySelector("body").appendChild(h1)

var btn = document.querySelector("button");

btn.addEventListener('click',function(){
    btn.textContent = "starting...";
    btn.style.backgroundColor = 'red';
})

btn.addEventListener('dblclick',function(){
    btn.textContent = "make new card";
    btn.style.backgroundColor = '#fff';
})

document.querySelector('body')
.addEventListener("mousemove",function(){
    console.log("moving...");
})