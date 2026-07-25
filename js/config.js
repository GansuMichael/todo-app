/**
 * ==========================================
 * To-Do List Application
 * Application Configuration
 * ==========================================
 */

const CONFIG = {


    /**
     * Application Information
     */
    APP_NAME: "To-Do List Application",

    VERSION: "1.0.0",


    /**
     * Storage Configuration
     */
    STORAGE_KEY: "todo_tasks",


    /**
     * Task Configuration
     */
    TASK_LIMIT: 500,


    DEFAULT_PRIORITY: "Medium",


    PRIORITIES: [

        "Low",

        "Medium",

        "High"

    ],


    /**
     * Validation Rules
     */
    VALIDATION: {

        TITLE_MIN_LENGTH: 3,

        TITLE_MAX_LENGTH: 100,

        DESCRIPTION_MAX_LENGTH: 500

    },


    /**
     * UI Configuration
     */
    UI: {

        NOTIFICATION_DURATION: 3000,

        ANIMATION_DURATION: 300


    },


    /**
     * Date Configuration
     */
    DATE_FORMAT: {

        LOCALE: "en-NG",

        OPTIONS: {

            year: "numeric",

            month: "short",

            day: "numeric"

        }

    },


    /**
     * Application Modes
     */
    MODE: {

        DEVELOPMENT: true,

        DEBUG: true

    }


};


/**
 * Make configuration globally available
 */

window.CONFIG = CONFIG;