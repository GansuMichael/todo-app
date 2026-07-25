/**
 * ==========================================
 * To-Do List Application
 * Task Model
 * ==========================================
 */

class Task {

    /**
     * Create a new task
     * @param {string} title
     * @param {string} description
     * @param {string} priority
     * @param {string} dueDate
     */
    constructor(
        title,
        description = "",
        priority = "Medium",
        dueDate = ""
    ) {

        this.id = this.generateId();

        this.title = title.trim();

        this.description = description.trim();

        this.priority = priority;

        this.dueDate = dueDate;

        this.completed = false;

        this.createdAt = new Date().toISOString();

        this.updatedAt = new Date().toISOString();

    }

    /**
     * Generate a unique ID
     * @returns {number}
     */
    generateId() {
        return Date.now() + Math.floor(Math.random() * 1000);
    }

    /**
     * Mark task as completed
     */
    markCompleted() {

        this.completed = true;

        this.updatedAt = new Date().toISOString();

    }

    /**
     * Mark task as pending
     */
    markPending() {

        this.completed = false;

        this.updatedAt = new Date().toISOString();

    }

    /**
     * Update task information
     * @param {Object} updates
     */
    update(updates = {}) {

        if (updates.title !== undefined) {
            this.title = updates.title.trim();
        }

        if (updates.description !== undefined) {
            this.description = updates.description.trim();
        }

        if (updates.priority !== undefined) {
            this.priority = updates.priority;
        }

        if (updates.dueDate !== undefined) {
            this.dueDate = updates.dueDate;
        }

        this.updatedAt = new Date().toISOString();

    }

    /**
     * Convert task to plain object
     * Useful for Local Storage
     */
    toJSON() {

        return {

            id: this.id,

            title: this.title,

            description: this.description,

            priority: this.priority,

            dueDate: this.dueDate,

            completed: this.completed,

            createdAt: this.createdAt,

            updatedAt: this.updatedAt

        };

    }

}

/**
 * Make Task class globally available
 */
window.Task = Task;