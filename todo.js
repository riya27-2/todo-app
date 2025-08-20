let inp=document.querySelector('input');
let btn=document.querySelector('button');
let ul=document.querySelector('ul');


btn.addEventListener("click",addtask);
function addtask(){
    let item=document.createElement("li");
    let debtn=document.createElement("button");
    
    item.innerText=inp.value;
   
    ul.appendChild(item);
    debtn.innerText="delete";
    item.append(debtn);
    debtn.classList.add("delete");
    inp.value="";
 }
ul.addEventListener("click",function(event){
   if(event.target.nodeName=="BUTTON"){
    let listitem= event.target.parentElement;
    //console.log(listitem);
    listitem.remove();
   }
});
/*
let debtns=document.querySelectorAll('.delete');

for(debtn of debtns){
debtn.addEventListener("click",function(){
    let par=this.parentElement;
    console.log(par);
    par.remove();
}
);
}
*/