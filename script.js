const input=document.querySelector("input");
const btn=document.querySelector("#add");
const todo=document.querySelector(".todo-List")
  let editTask=null;
     
btn.addEventListener("click",()=>{
    let val=input.value;
    if(val.trim() === "") return;
    
     if(editTask){
        editTask.textContent=val;
        editTask=null;
        input.value="";
        return;
      }
    let div= document.createElement("div");
    div.classList.add("li");

    let h3=document.createElement("h3");
    h3.textContent=val;

    let btnContainer=document.createElement("div");

    let editbtn=document.createElement("button");
    editbtn.textContent="Edit";
    editbtn.classList.add("edit","btn");

    let delbtn=document.createElement("button");
    delbtn.textContent="Delete";
    delbtn.classList.add("btn","del");

    btnContainer.append(editbtn,delbtn);
    div.append(h3,btnContainer);
    todo.append(div);

    input.value="";

    delbtn.addEventListener("click",()=>{
        div.remove();
    })
  
   editbtn.addEventListener("click",()=>{
      input.value=h3.textContent;
      editTask=h3;
   });

})

