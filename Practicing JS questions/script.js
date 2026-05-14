// Create an HTML page with a button. When the button is clicked,change the text of a paragraph element

// var paragraph = document.querySelector('p')
// var btn = document.querySelector('button');
// btn.addEventListener('click',()=>{
//     paragraph.textContent = 'hey,Hello'
// })

// Create a page with two images and a button, on clicking the button the images should swap

// var img1 = document.querySelector('#img1');
// var img2 = document.querySelector('#img2');
// var btn = document.querySelector("button");

// btn.addEventListener('click',()=>{
//     var src1 = img1.src;
//     var src2 = img2.src;
//     img1.src = src2;
//     img2.src = src1;
// })

// Create a form with input fields and a submit button. Use JavaScript to validate the form and display an error message if the input is invalid

// Avoiding page reload
// event.preventDefault

//need to avoid submission of form

// let form = document.querySelector("form")
// // let inp1 = document.querySelector("#input1")
// // let inp2 = document.querySelector("#input2")

// var inps = document.querySelectorAll('input[type="text"]');
// let err = document.querySelector("#error")

// form.addEventListener("submit",function(ev){
//     ev.preventDefault();
    
//     for(var i = 0;i<inps.length; i++){
//         if(inps[i].value.trim()==''){
//             err.textContent = 'error';
//             break;
//         }
//         else{
//              err.textContent = ''
//         }
//     }
// })


// Create an unordered list. Allow users to add and remove list dynamically using buttons

var add = document.querySelector("#add");
var remove = document.querySelector("#remove");
var inp = document.querySelector("input");
var li;
var ul = document.querySelector('ul');

add.addEventListener("click",function(){
   if(inp.value.trim()===''){}
   else{
    li = document.createElement('li');
    li.textContent = inp.value;
    ul.appendChild(li);
    inp.value = '';
   }
})

remove.addEventListener("click",function(){
    ul.removeChild(li)
})

