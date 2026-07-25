/**
 * ==========================================
 * To-Do List Application
 * Main Application Controller
 * ==========================================
 */


const App = {


    /**
     * Application initialization
     */
    init() {


        console.log(
            `${CONFIG.APP_NAME} v${CONFIG.VERSION} Started`
        );


        this.initializeModules();


        this.loadApplication();


    },


    /**
      * Initialize all application modules
      */
    initializeModules() {


        // Add Task Feature

        AddTask.init();



        // View Tasks Feature

        ViewTasks.init();



        // Complete Task Feature

        CompleteTask.init();



        // Edit Task Feature

        EditTask.init();



        // Delete Task Feature

        DeleteTask.init();



        // Search Feature

        SearchTasks.init();



        // Filter Feature

        FilterTasks.init();



        // Statistics Feature

        Statistics.init();


    },


    /**
     * Load application data
     */
    loadApplication() {


        // Load existing tasks

        ViewTasks.loadTasks();



        // Update dashboard statistics

        Statistics.update();



        console.log(
            "Application Ready"
        );


    },


    /**
     * Restart application
     */
    restart() {


        location.reload();


    },


    /**
     * Clear all application data
     */
    clearData() {


        const confirmed =
            Utils.confirmAction(
                "Delete all tasks permanently?"
            );



        if(confirmed){


            Storage.clearTasks();



            UI.refresh([]);



            Statistics.update();



            Utils.showNotification(
                "All tasks removed"
            );


        }


    }


};


/**
 * Start application after page loads
 */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        App.init();

    }
);


/**
 * Make App globally available
 */

window.App = App;