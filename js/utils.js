/**
 * ==========================================
 * To-Do List Application
 * Utility Functions
 * ==========================================
 */

const Utils = {

    /**
     * Generate a unique ID
     * @returns {number}
     */
    generateId() {
        return Date.now() + Math.floor(Math.random() * 1000);
    },

    /**
     * Format a date into a readable string
     * @param {string} date
     * @returns {string}
     */
    formatDate(date) {

        if (!date) return "No Due Date";

        return new Date(date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric"
        });

    },

    /**
     * Format date and time
     * @param {string} date
     * @returns {string}
     */
    formatDateTime(date) {

        return new Date(date).toLocaleString("en-US", {
            dateStyle: "medium",
            timeStyle: "short"
        });

    },

    /**
     * Trim extra spaces
     * @param {string} text
     * @returns {string}
     */
    cleanText(text) {

        return text.trim().replace(/\s+/g, " ");

    },

    /**
     * Escape HTML to prevent XSS
     * @param {string} text
     * @returns {string}
     */
    escapeHTML(text) {

        const div = document.createElement("div");

        div.textContent = text;

        return div.innerHTML;

    },

    /**
     * Show notification
     * @param {string} message
     * @param {string} type
     */
    showNotification(message, type = "success") {

        let notification = document.querySelector(".notification");

        if (!notification) {

            notification = document.createElement("div");

            notification.className = "notification";

            document.body.appendChild(notification);

        }

        notification.textContent = message;

        notification.className = `notification show ${type}`;

        setTimeout(() => {

            notification.classList.remove("show");

        }, 3000);

    },

    /**
     * Confirm before deleting
     * @param {string} message
     * @returns {boolean}
     */
    confirmAction(message = "Are you sure?") {

        return window.confirm(message);

    },

    /**
     * Create an HTML element
     * @param {string} tag
     * @param {string} className
     * @returns {HTMLElement}
     */
    createElement(tag, className = "") {

        const element = document.createElement(tag);

        if (className) {

            element.className = className;

        }

        return element;

    },

    /**
     * Capitalize first letter
     * @param {string} text
     * @returns {string}
     */
    capitalize(text) {

        if (!text) return "";

        return text.charAt(0).toUpperCase() + text.slice(1);

    },

    /**
     * Check if value is empty
     * @param {*} value
     * @returns {boolean}
     */
    isEmpty(value) {

        return (
            value === null ||
            value === undefined ||
            value.toString().trim() === ""
        );

    }

};

/**
 * Make Utils globally available
 */
window.Utils = Utils;