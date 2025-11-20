/*
  Students Tasks
  [1] Use Sweet alert If Inout is Empty
  [2] Check If Task Exist
  [3] Create Delete All Tasks Button
  [4] Create Finish All Tasks Button
 */
//Setting Up Variables
let theInput = document.querySelector(".add-task input");
let theAddButton = document.querySelector(".add-task span");
let tasksContainer = document.querySelector(".tasks-content");
let tasksCount = document.querySelector(".tasks-count span");
let tasksComleted = document.querySelector(".tasks-completed span");


//Focus On Input Field

window.onload = function () {
    theInput.focus();
}
//Adding The task
theAddButton.onclick = function () {

    //If Input is Empty
    if (theInput.value === '') {
        console.log("No value");
    }

    else {
        let noTasksMsg = document.querySelector(".no-tasks-message");
 
        //Check If Span With No Tasks Message If Exist
        if (document.body.contains(document.querySelector(".no-tasks-message"))) {
            // Remove No Tasks Message
            noTasksMsg.remove();
        }

        //Create Span ELemenet
        let mainSpan = document.createElement("span");

        //Cteate Delete Button
        let deleteElement = document.createElement("span");

        //Create The Span Text 
        let text = document.createTextNode(theInput.value);

        //Create The Delete Button Text
        let deleteText = document.createTextNode("Delete");

        //Add Text To  Main Span
        mainSpan.appendChild(text);

        // Add Class To Main Span
        mainSpan.className = 'task-box';

        //Add Text To Delete Button
        deleteElement.appendChild(deleteText);

        //Add Class to Delete Button
        deleteElement.className = 'delete';

        //Add Delete Button To Main Span
        mainSpan.appendChild(deleteElement);

        //Add The task To The Container
        tasksContainer.appendChild(mainSpan);

        //Empty the Input
        theInput.value = '';
        theInput.focus();

    }
};


document.addEventListener('click', function (e) {

    //Delete Task
    if (e.target.className == 'delete') {

        e.target.parentNode.remove();

        //Check Number Of Tasks Inside The Container
        if (tasksContainer.childElementCount == 0) {
            createNoTasks();
        }
    }
    // Finish Task
    if (e.target.classList.contains('task-box')) {

        //Toggle Class `Finished`
        e.target.classList.toggle("finished");
    }

})

//Function To Create No Tasks Message
function createNoTasks() {

    //Create Message Span Element
    let msgSpan = document.createElement("span");

    //Create The Text Message
    let msgText = document.createTextNode("No Tasks To Show");

    //Add Text To Message Span Element
    msgSpan.appendChild(msgText);

    //Add Class To Message Span
    msgSpan.className = 'no-tasks-message';

    //Append The Message Span Element To The Task Container
    tasksContainer.appendChild(msgSpan);

}







