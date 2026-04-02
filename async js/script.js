// ASYNC
// sync - main call stack

// async
// if any time is taken to execute the code,by default it is understood as async ans code side stack mai chala jata hai


// setTimeOut - kuch daer baad chlta hai
console.log("hey 1")
console.log("hey 2")
setTimeout(function(){
    console.log("hey 3");
},1000)

console.log("hey 4");


// setInterval - kuch daer bbad baar baar
var count = 1;
const interval = setInterval(function(){
    ++count;
    console.log(count);
    if(count === 4) clearInterval(interval)
},2000)

// Fetch API - ye kisi aur url par jakr data laega 

fetch(`https://randomuser.me/api/`).then(raw => raw.json()).then(data=>console.log(data))

// Axios - thoda jadaa developer friendly
// promise

const parchi = new Promise(function(resolve,reject){
    fetch(`https://randomuser.me/api/`).then(raw=>raw.json()).then( data =>{
        if(data.results[0].gender === "male") resolve();
        else reject();
    });
});

parchi.then(()=>{
    console.log("male hai");
})
.catch(()=>{
    console.log("female");
})

// Callbacks
function doSomeAsyncTask(url,callback){
    fetch(url)
    .then(raw=>raw.json())
    .then(result => {
        callback(result)
    })
}

getData("https://randomuser.me/api/", function(result){
    console.log(result.results[0].gender, result.results[0].email, result.results[0].name)
})

// async/await - 

async function abcd(){
    let a = await fetch(`https://randomuser.me/api/`);
    a= await a.json();
    console.log(a);
}

// callbacks vs promises vs async/await
// callback

function dataFetcher(url,callback){
    fetch(url).then(raw=>raw.json())
    .then(result =>{
        callback(result);
    })
}

dataFetcher("https://randomuser.me/api",function(result){
console.log(result);
})

// 
function dataFetcher(url){
    const parchi =new Promise((resolve,reject)=>{
    fetch(url)
    .then(raw=>raw.json())
    .then(res=>{
        resolve(res);
    })
    .catch(()=>{
        reject();
    })
    return parchi;
})
}

dataFetcher("https://randomuser.me/api")
.then((res)=>{
    console.log(res)
}
)

// async/await
async function dataFetcher(url){
    let data = await fetch(url);
    let result = await data.json();
    return result;
}

async()=>{
    const data = await dataFetcher(`https://randomuser.me/api`);
    console.log(data)
}


