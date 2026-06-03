var count=0;
var counting=document.getElementById("count")
var increa=document.getElementById("increament-btn")
var decrea=document.getElementById("decreament-btn")
var resets=document.getElementById("reset")
increa.addEventListener("click",()=>{
         count++
         counting.textContent=count
})
decrea.addEventListener("click",()=>{
    count--
    counting.textContent=count
})
resets.addEventListener("click",()=>{
    count=0
    counting.textContent=count
})