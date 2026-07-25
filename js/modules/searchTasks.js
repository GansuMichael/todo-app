/**
 * ==========================================
 * To-Do List Application
 * Search Tasks Module
 * ==========================================
 */

const SearchTasks = {


    /**
     * Initialize search feature
     */
    init() {


        const searchInput =
            document.getElementById("searchInput");


        if (!searchInput) return;



        searchInput.addEventListener(
            "input",
            (event) => {


                const keyword =
                    event.target.value;


                this.search(keyword);


            }
        );


    },


    /**
     * Search tasks
     * @param {string} keyword
     */
    search(keyword = "") {


        const tasks =
            Storage.getTasks();



        // If search is empty, show all tasks

        if(keyword.trim() === ""){


            UI.refresh(tasks);

            return;

        }



        const filteredTasks =
            tasks.filter(task => {


                return (

                    task.title
                    .toLowerCase()
                    .includes(
                        keyword.toLowerCase()
                    )

                    ||

                    task.description
                    .toLowerCase()
                    .includes(
                        keyword.toLowerCase()
                    )

                );


            });



        UI.refresh(filteredTasks);


    },


    /**
     * Clear search field
     */
    clear() {


        const searchInput =
            document.getElementById(
                "searchInput"
            );


        if(searchInput){

            searchInput.value = "";

        }


        UI.refresh(
            Storage.getTasks()
        );


    }


};


/**
 * Make module globally available
 */

window.SearchTasks = SearchTasks;