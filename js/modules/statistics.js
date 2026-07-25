/**
 * ==========================================
 * To-Do List Application
 * Statistics Module
 * ==========================================
 */

const Statistics = {


    /**
     * Initialize statistics
     */
    init() {

        this.update();

    },


    /**
     * Update all statistics
     */
    update() {


        const tasks =
            Storage.getTasks();



        const total =
            tasks.length;



        const completed =
            tasks.filter(
                task => task.completed
            ).length;



        const pending =
            total - completed;



        const percentage =
            total === 0
                ? 0
                : Math.round(
                    (completed / total) * 100
                );



        this.render({

            total,

            completed,

            pending,

            percentage

        });


    },


    /**
     * Display statistics on screen
     * @param {Object} stats
     */
    render(stats) {


        const totalElement =
            document.getElementById(
                "totalTasks"
            );


        const completedElement =
            document.getElementById(
                "completedTasks"
            );


        const pendingElement =
            document.getElementById(
                "pendingTasks"
            );



        if(totalElement){

            totalElement.textContent =
                stats.total;

        }



        if(completedElement){

            completedElement.textContent =
                stats.completed;

        }



        if(pendingElement){

            pendingElement.textContent =
                stats.pending;

        }


    },


    /**
     * Get statistics data
     * @returns {Object}
     */
    getStatistics() {


        const tasks =
            Storage.getTasks();



        const total =
            tasks.length;



        const completed =
            tasks.filter(
                task => task.completed
            ).length;



        return {

            total,

            completed,

            pending:
                total - completed,

            percentage:
                total === 0
                    ? 0
                    :
                    Math.round(
                        (completed / total) * 100
                    )

        };


    }


};


/**
 * Make module globally available
 */

window.Statistics = Statistics;