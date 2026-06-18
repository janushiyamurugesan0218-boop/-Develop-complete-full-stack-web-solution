// ==========================================
// 1. DOM Element Selectors
// ==========================================
const taskList = document.getElementById('taskList');
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');

// ==========================================
// 2. Core Functions (API Communications)
// ==========================================

/**
 * Fetches the current list of tasks from the backend Node.js server
 * and dynamically renders them into the HTML list.
 */
async function loadTasks() {
    // Clear the existing list items to prevent duplicates
    taskList.innerHTML = ''; 
    
    try {
        // Send a GET request to the Express API backend
        const response = await fetch('/api/tasks');
        const tasks = await response.json();
        
        // Loop through the data array received from the server
        tasks.forEach(task => {
            const li = document.createElement('li');
            li.textContent = task.text;
            taskList.appendChild(li);
        });
    } catch (error) {
        console.error('Error fetching tasks from server:', error);
    }
}

/**
 * Sends a POST request to the backend server to permanently 
 * add a new task to the list.
 */
async function addTask() {
    const taskText = taskInput.value.trim();
    
    // Stop the function if the user didn't type anything
    if (!taskText) return;

    try {
        // Send a POST request with JSON payload to the Express API backend
        const response = await fetch('/api/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text: taskText })
        });

        // If the server successfully creates the task, reset input and refresh list
        if (response.ok) {
            taskInput.value = ''; 
            await loadTasks(); 
        }
    } catch (error) {
        console.error('Error sending new task to server:', error);
    }
}

// ==========================================
// 3. Event Listeners & Initialization
// ==========================================

// Trigger addTask when the "Add" button is clicked
addBtn.addEventListener('click', addTask);

// Trigger addTask when the user presses the "Enter" key inside the input box
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Automatically fetch and display tasks as soon as the page finishes loading
loadTasks();