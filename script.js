const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

//function to add the tasks

function addTask(){

    //check if text is entered
    if(inputBox.value === ''){
        alert("You must Enter a Task, Please!!");
    }
    else{
        //if text exist on the  input then we add the list to the tasks
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);

        //add list buttons (X)

        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    
    //to store the list locally even after browser refresh
    saveData();
    inputBox.focus();
}

//we need to add event listeners to check and uncheck, and delete the tasks
listContainer.addEventListener("click", function(e){
if(e.target.tagName == "LI"){
    e.target.classList.toggle("checked");
    saveData();

} else if(e.target.tagName === "SPAN"){
    e.target.parentElement.remove();
    saveData();
}


}, false);


function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);

}

function getData(){

    listContainer.innerHTML = localStorage.getItem("data");
}

getData();