document.addEventListener('DOMContentLoaded', () => {

    // 1. Select DOM Elements
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // --- LOCAL STORAGE FUNCTIONS ---

    // Function to save the current list of tasks to Local Storage
    function saveTasks() {
        const tasks = taskList.querySelectorAll('li');
        const tasksArray = [];
        
        tasks.forEach(task => {
            // Get the text content, and slice off the 'Remove' button text (last 6 characters)
            // This is done because the button text is also inside the li.textContent
            // We use .trim() to clean up any extra space.
            let taskText = task.textContent.slice(0, -6).trim(); 
            tasksArray.push(taskText);
        });

        // Save the array as a JSON string
        localStorage.setItem('tasks', JSON.stringify(tasksArray));
    }

    // Function to load tasks from Local Storage when the page loads
    function loadTasks() {
        const savedTasks = localStorage.getItem('tasks');
        
        if (!savedTasks) return; // Exit if there are no saved tasks

        // Convert the JSON string back into a JavaScript array
        const tasksArray = JSON.parse(savedTasks);

        // Re-create the HTML elements for each saved task
        tasksArray.forEach(taskText => {
            createTaskElement(taskText); 
        });
    }

    // --- TASK CREATION HELPER ---

    // Function to create the <li> element and its remove button
    function createTaskElement(taskText) {
        const li = document.createElement('li');
        li.textContent = taskText;

        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.classList.add('remove-btn');

        // Make the 'Remove' button work AND save the list!
        removeBtn.onclick = function() {
            taskList.removeChild(li);
            saveTasks(); // Save after removing a task
        };

        li.appendChild(removeBtn);
        taskList.appendChild(li);
    }

    // --- MAIN ADD TASK FUNCTION ---

    function addTask() {
        const taskText = taskInput.value.trim();

        if (taskText === '') {
            alert('A task cannot be empty. Please enter something!');
            return;
        }

        // Create the task element and add it to the list
        createTaskElement(taskText); 

        // Save the new list to Local Storage!
        saveTasks(); 

        // Clear the input box
        taskInput.value = '';
    }

    // --- EVENT LISTENERS ---

    // 1. When the "Add Task" button is clicked
    addButton.addEventListener('click', addTask);

    // 2. When the 'Enter' key is pressed in the input field
    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });
    
    // **FINALLY:** Load any saved tasks when the app first runs!
    loadTasks();
});