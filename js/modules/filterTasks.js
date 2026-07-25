/**
 * ==========================================
 * To-Do List Application
 * Filter Tasks Module
 * ==========================================
 */

const FilterTasks = {


    currentFilter: "all",


    /**
     * Initialize filter buttons
     */
    init() {


        const allButton =
            document.getElementById("allBtn");


        const pendingButton =
            document.getElementById("pendingBtn");


        const completedButton =
            document.getElementById("completedBtn");



        if(allButton){

            allButton.addEventListener(
                "click",
                () => {

                    this.setFilter("all", allButton);

                }
            );

        }



        if(pendingButton){

            pendingButton.addEventListener(
                "click",
                () => {

                    this.setFilter(
                        "pending",
                        pendingButton
                    );

                }
            );

        }



        if(completedButton){

            completedButton.addEventListener(
                "click",
                () => {

                    this.setFilter(
                        "completed",
                        completedButton
                    );

                }
            );

        }


    },


    /**
     * Set active filter
     * @param {string} filter
     * @param {HTMLElement} button
     */
    setFilter(filter, button) {


        this.currentFilter = filter;


        UI.setActiveFilter(button);


        this.applyFilter();


    },


    /**
     * Apply selected filter
     */
    applyFilter() {


        const tasks =
            Storage.getTasks();



        let filteredTasks;



        switch(this.currentFilter){


            case "pending":

                filteredTasks =
                    tasks.filter(
                        task => !task.completed
                    );

                break;



            case "completed":

                filteredTasks =
                    tasks.filter(
                        task => task.completed
                    );

                break;



            case "all":

            default:

                filteredTasks = tasks;

                break;


        }



        UI.refresh(filteredTasks);


    },


    /**
     * Get current filter
     */
    getCurrentFilter() {


        return this.currentFilter;


    }


};


/**
 * Make module globally available
 */

window.FilterTasks = FilterTasks;