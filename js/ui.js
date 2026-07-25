/**
 * ==========================================
 * To-Do List Application
 * User Interface Module
 * ==========================================
 */

const UI = {


    /**
     * Render all tasks
     * @param {Array} tasks
     */
    renderTasks(tasks = []) {

        const taskList =
            document.getElementById("taskList");


        if (!taskList) return;


        taskList.innerHTML = "";


        if (tasks.length === 0) {

            this.showEmptyState();

            return;

        }


        tasks.forEach(task => {

            const taskElement =
                this.createTaskElement(task);

            taskList.appendChild(taskElement);

        });

    },


    /**
     * Create a single task HTML element
     * @param {Object} task
     * @returns {HTMLElement}
     */
    createTaskElement(task) {


        const li =
            document.createElement("li");


        li.className =
            `task-item ${task.completed ? "completed" : ""}`;


        li.dataset.id = task.id;


        li.innerHTML = `

            <div class="task-content">

                <h3 class="task-title">
                    ${Utils.escapeHTML(task.title)}
                </h3>


                <p class="task-date">
                    Created:
                    ${Utils.formatDateTime(task.createdAt)}
                </p>


                <span class="
                    status-badge
                    ${task.completed 
                        ? "status-completed"
                        : "status-pending"}
                ">
                    ${task.completed 
                        ? "Completed"
                        : "Pending"}
                </span>

            </div>


            <div class="task-actions">

                <button 
                    class="complete-btn"
                    data-action="complete">
                    ${task.completed 
                        ? "Undo"
                        : "Complete"}
                </button>


                <button 
                    class="edit-btn"
                    data-action="edit">
                    Edit
                </button>


                <button 
                    class="delete-btn"
                    data-action="delete">
                    Delete
                </button>

            </div>

        `;


        return li;

    },


    /**
     * Display empty task message
     */
    showEmptyState() {


        const taskList =
            document.getElementById("taskList");


        taskList.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">
                    📝
                </div>

                <h3>
                    No Tasks Available
                </h3>

                <p>
                    Add your first task to get started.
                </p>

            </div>

        `;

    },


    /**
     * Update task statistics
     * @param {Array} tasks
     */
    updateStatistics(tasks = []) {


        const total =
            document.getElementById("totalTasks");


        const completed =
            document.getElementById("completedTasks");


        const pending =
            document.getElementById("pendingTasks");


        if (!total) return;


        total.textContent =
            tasks.length;


        completed.textContent =
            tasks.filter(
                task => task.completed
            ).length;


        pending.textContent =
            tasks.filter(
                task => !task.completed
            ).length;

    },


    /**
     * Render entire application
     * @param {Array} tasks
     */
    refresh(tasks = []) {


        this.renderTasks(tasks);

        this.updateStatistics(tasks);

    },


    /**
     * Clear form fields
     */
    clearTaskForm() {


        const title =
            document.getElementById("taskTitle");


        if(title){

            title.value = "";

        }

    },


    /**
     * Get task input value
     * @returns {string}
     */
    getTaskInput() {


        const input =
            document.getElementById("taskTitle");


        return input
            ? input.value.trim()
            : "";

    },


    /**
     * Highlight active filter button
     * @param {HTMLElement} button
     */
    setActiveFilter(button) {


        const buttons =
            document.querySelectorAll(
                ".filters button"
            );


        buttons.forEach(btn => {

            btn.classList.remove("active");

        });


        button.classList.add("active");

    },


    /**
     * Show loading indicator
     */
    showLoading() {


        const taskList =
            document.getElementById("taskList");


        if(taskList){

            taskList.innerHTML = `

                <div class="spinner"></div>

            `;

        }

    }

};


/**
 * Make UI globally available
 */

window.UI = UI;