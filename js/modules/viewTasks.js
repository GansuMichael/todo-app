/**
 * ==========================================
 * To-Do List Application
 * View Tasks Module
 * ==========================================
 */

const ViewTasks = {


    /**
     * Initialize View Tasks module
     */
    init() {

        this.loadTasks();

    },


    /**
     * Load tasks from storage
     */
    loadTasks() {


        // Show loading state

        UI.showLoading();



        // Get tasks from Local Storage

        const tasks =
            Storage.getTasks();



        // Render tasks on screen

        setTimeout(() => {


            UI.refresh(tasks);


        }, 300);


    },


    /**
     * Get all tasks
     * @returns {Array}
     */
    getAllTasks() {


        return Storage.getTasks();


    },


    /**
     * Refresh task display
     */
    refresh() {


        const tasks =
            this.getAllTasks();


        UI.refresh(tasks);


    }


};


/**
 * Make module globally available
 */

window.ViewTasks = ViewTasks;