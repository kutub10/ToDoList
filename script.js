
//let count = 1;
function addToDo(){
   // const element = document.querySelector("input");
    const element = document.getElementById("taskInput");
    const value = element.value;
    if(value === ""){
        alert("Please enter a task");
        return;
    }   
    const newDiv = document.createElement("div");
    //newDiv.textContent =count+"."+ value ;
    newDiv.innerHTML =" &#10004; "+ value;
    document.body.appendChild(newDiv);
    newDiv.className="task";
    //count++;
    element.value ="";  
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "deleteButton";
    newDiv.appendChild(deleteButton);
    deleteButton.onclick = function(){
        deleteToDo(newDiv);
    }
    

}
function deleteToDo(deletediv){
    deletediv.remove();
    count--;
    
}