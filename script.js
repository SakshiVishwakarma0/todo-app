let btn = document.querySelector("#addBtn");
let input = document.querySelector("#taskInput");
let ul = document.querySelector("#taskList");

btn.addEventListener('click', async () => {
   let li = document.createElement("li");

   if(input.value === ""){
      alert("Please enter a task");
      return;
   }

   li.innerHTML = input.value;
   input.value = "";
   ul.append(li);

   let deletebtn = document.createElement("button");
   deletebtn.innerHTML = "Delete";
   li.append(deletebtn);

   ul.addEventListener('click', async(event) =>{
     if(event.target.nodeName == "BUTTON"){
       let listItem = event.target.parentElement;
       listItem.remove();
       console.log("Item deleted");
     }
   })

})