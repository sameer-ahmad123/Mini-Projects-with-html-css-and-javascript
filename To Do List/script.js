const taskInput = document.getElementById('task-input');
const categoryInput = document.getElementById('category-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const stats = document.getElementById('stats');

// 1. THE STATE (The single source of truth)
// Go to localStorage and get 'todos'. If it's empty, start an empty array []
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// 2. THE RENDER FUNCTION (Draws the UI based on the array)
function renderTodos() {
    // Save the current array to the browser's memory first!
    localStorage.setItem('todos', JSON.stringify(todos));
    
    todoList.innerHTML = ''; // Wipe the screen clean before drawing
    let pendingCount = 0;

    // Loop through our array and create HTML for every item
    todos.forEach((todo, index) => {
        if (todo.completed === false) {
            pendingCount++;
        }

        const li = document.createElement('li');
        
        // If the task is done, add the CSS class that strikes a line through it
        if (todo.completed === true) {
            li.classList.add('completed');
        }

        // We use Template Literals to inject the data and the Array Index!
        li.innerHTML = `
            <div class="task-info">
                <input type="checkbox" ${todo.completed ? 'checked' : ''} onclick="toggleTask(${index})">
                <span class="task-text">${todo.text}</span>
                <span class="category-badge">${todo.category}</span>
            </div>
            <button class="delete-btn" onclick="deleteTask(${index})">X</button>
        `;
        
        todoList.appendChild(li);
    });

    // Update the counter at the top
    stats.innerText = `${pendingCount} tasks pending`;
}

// 3. CREATE DATA (Add a new task to the array)
addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (text === '') {
        alert('Please enter a task!');
        return;
    }

    // Push an OBJECT into the array
    todos.push({
        text: text,
        category: categoryInput.value,
        completed: false // All new tasks start as not completed
    });

    taskInput.value = ''; // clear input
    renderTodos(); // Redraw the screen!
});

// 4. UPDATE DATA (Flip completed from true to false)
window.toggleTask = (index) => {
    // If it was true, make it false. If false, make it true.
    todos[index].completed = !todos[index].completed;
    renderTodos(); // Redraw the screen!
};

// 5. DELETE DATA (Remove it from the array)
window.deleteTask = (index) => {
    // .splice() removes 1 item at the specific index position
    todos.splice(index, 1);
    renderTodos(); // Redraw the screen!
};

// 6. INITIAL BOOTUP (Run this once when the page loads)
renderTodos();
    
