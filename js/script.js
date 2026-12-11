let add =document.getElementById("add")
let inputField =document.getElementById("inputField")
let sub =document.getElementById("sub")

let c = 0
add.addEventListener("click",()=>{

   c+=1
   inputField.innerText=c;


})


sub.addEventListener("click",()=>{
    
    if(c>0){
        c-=1;
    inputField.innerText=c;
    }
})