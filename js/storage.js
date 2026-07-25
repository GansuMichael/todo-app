/**
 * ==========================================
 * To-Do List Application
 * Storage Module
 * ==========================================
 */

const STORAGE_KEY = "todo_tasks";

/**
 * Storage Manager
 */
const Storage = {

    /**
     * Get all tasks from Local Storage
     * @returns {Array}
     */
    getTasks() {

        const tasks = localStorage.getItem(STORAGE_KEY);

        return tasks ? JSON.parse(tasks) : [];

    },

    /**
     * Save all tasks to Local Storage
     * @param {Array} tasks
     */
    saveTasks(tasks) {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(tasks)
        );

    },

    /**
     * Add a new task
     * @param {Object} task
     */
    addTask(task) {

        const tasks = this.getTasks();

        tasks.push(task);

        this.saveTasks(tasks);

    },

    /**
     * Find a task by ID
     * @param {Number} id
     * @returns {Object|null}
     */
    findTask(id) {

        const tasks = this.getTasks();

        return tasks.find(task => task.id === id) || null;

    },

    /**
     * Update an existing task
     * @param {Number} id
     * @param {Object} updatedTask
     * @returns {Boolean}
     */
    updateTask(id, updatedTask) {

        const tasks = this.getTasks();

        const index = tasks.findIndex(
            task => task.id === id
        );

        if (index === -1) {
            return false;
        }

        tasks[index] = updatedTask;

        this.saveTasks(tasks);

        return true;

    },

    /**
     * Delete a task
     * @param {Number} id
     * @returns {Boolean}
     */
    deleteTask(id) {

        const tasks = this.getTasks();

        const filteredTasks = tasks.filter(
            task => task.id !== id
        );

        if (filteredTasks.length === tasks.length) {
            return false;
        }

        this.saveTasks(filteredTasks);

        return true;

    },

    /**
     * Remove all tasks
     */
    clearTasks() {

        localStorage.removeItem(STORAGE_KEY);

    },

    /**
     * Count all tasks
     * @returns {Number}
     */
    countTasks() {

        return this.getTasks().length;

    },

    /**
     * Count completed tasks
     * @returns {Number}
     */
    countCompleted() {

        return this.getTasks().filter(
            task => task.completed
        ).length;

    },

    /**
     * Count pending tasks
     * @returns {Number}
     */
    countPending() {

        return this.getTasks().filter(
            task => !task.completed
        ).length;

    }

};

/**
 * Make Storage globally available
 */
window.Storage = Storage;