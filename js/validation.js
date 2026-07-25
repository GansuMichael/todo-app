/**
 * ==========================================
 * To-Do List Application
 * Validation Module
 * ==========================================
 */

const Validation = {

    /**
     * Validate task title
     * @param {string} title
     * @returns {Object}
     */
    validateTitle(title) {

        if (!title || title.trim() === "") {

            return {
                valid: false,
                message: "Task title cannot be empty"
            };

        }


        if (title.trim().length < 3) {

            return {
                valid: false,
                message: "Task title must contain at least 3 characters"
            };

        }


        if (title.trim().length > 100) {

            return {
                valid: false,
                message: "Task title cannot exceed 100 characters"
            };

        }


        return {
            valid: true,
            message: "Valid title"
        };

    },


    /**
     * Validate description
     * @param {string} description
     * @returns {Object}
     */
    validateDescription(description = "") {


        if (description.length > 500) {

            return {
                valid: false,
                message: "Description cannot exceed 500 characters"
            };

        }


        return {
            valid: true,
            message: "Valid description"
        };

    },


    /**
     * Validate priority
     * @param {string} priority
     * @returns {Object}
     */
    validatePriority(priority) {


        const allowedPriorities = [
            "Low",
            "Medium",
            "High"
        ];


        if (!allowedPriorities.includes(priority)) {

            return {
                valid: false,
                message: "Invalid priority selected"
            };

        }


        return {
            valid: true,
            message: "Valid priority"
        };

    },


    /**
     * Validate due date
     * @param {string} dueDate
     * @returns {Object}
     */
    validateDueDate(dueDate) {


        if (!dueDate) {

            return {
                valid: true,
                message: "No due date provided"
            };

        }


        const selectedDate = new Date(dueDate);

        const today = new Date();

        today.setHours(0,0,0,0);


        if (selectedDate < today) {

            return {
                valid: false,
                message: "Due date cannot be in the past"
            };

        }


        return {
            valid: true,
            message: "Valid due date"
        };

    },


    /**
     * Validate complete task object
     * @param {Object} task
     * @returns {Object}
     */
    validateTask(task) {


        const titleValidation =
            this.validateTitle(task.title);


        if (!titleValidation.valid) {

            return titleValidation;

        }


        const descriptionValidation =
            this.validateDescription(task.description);


        if (!descriptionValidation.valid) {

            return descriptionValidation;

        }


        const priorityValidation =
            this.validatePriority(task.priority);


        if (!priorityValidation.valid) {

            return priorityValidation;

        }


        const dateValidation =
            this.validateDueDate(task.dueDate);


        if (!dateValidation.valid) {

            return dateValidation;

        }


        return {

            valid: true,

            message: "Task is valid"

        };

    },


    /**
     * Sanitize task data
     * @param {Object} task
     * @returns {Object}
     */
    sanitizeTask(task) {


        return {

            ...task,

            title: task.title.trim(),

            description:
                task.description
                ? task.description.trim()
                : "",

            priority:
                task.priority || "Medium"

        };

    }

};


/**
 * Make Validation globally available
 */
window.Validation = Validation;