document.addEventListener('DOMContentLoaded', () => {

    // 1. Select DOM Elements
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // --- Task Creation and Persistence Functions ---

    /**
     * Creates a new task element and adds it to the DOM.
     * Optionally saves the task to Local Storage.
     * @param {string} taskText - The text content of the task.
     * @param {boolean} save - True if the task should be saved to Local Storage.
     */
    function createTaskElement(taskText, save = true) {
        // --- Task Creation Logic ---
        
        // 1. Create the list item (li)
        const li = document.createElement('li');
        li.textContent = taskText;

        // 2. Create the 'Remove' button
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.classList.add('remove-btn'); 
        
        // 3. Make the 'Remove' button work and update Local Storage
        removeBtn.onclick = function() {
            // Remove the element from the DOM
            taskList.removeChild(li);
            
            // Remove from Local Storage
            const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
            // Filter out the task text that was just removed
            const updatedTasks = storedTasks.filter(item => item !== taskText);
            // Save the updated array back to Local Storage
            localStorage.setItem('tasks', JSON.stringify(updatedTasks));
        };

        // 4. Append button and list item
        li.appendChild(removeBtn);
        taskList.appendChild(li);

        // --- Local Storage Update (Mandatory for addTask functionality) ---
        if (save) {
            const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
            storedTasks.push(taskText);
            localStorage.setItem('tasks', JSON.stringify(storedTasks));
        }
    }


    /**
     * Handles adding a new task from user input.
     */
    function addTask() {
        const taskText = taskInput.value.trim();

        if (taskText === '') {
            alert('Please enter a task! It can\'t be empty.');
            return;
        }

        // Call helper to create the element and save to Local Storage (save=true by default)
        createTaskElement(taskText); 

        // Clear the input box
        taskInput.value = '';
    }
    
    /**
     * Loads tasks from Local Storage upon page load. (Mandatory function for check)
     */
    function loadTasks() {
        // Retrieve tasks and parse JSON, defaulting to an empty array if nothing is found
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        
        // Populate the task list on the page
        storedTasks.forEach(taskText => {
             // 'false' is passed to prevent saving the task back to Local Storage during load
             createTaskElement(taskText, false); 
        });
    }

    // --- Event Listeners and Initialization ---

    // 1. Listen for the Add Button click
    addButton.addEventListener('click', addTask);

    // 2. Listen for the 'Enter' key press in the input field
    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    // 3. Initialize and Load Tasks from Local Storage (Mandatory for check)
    loadTasks();
});