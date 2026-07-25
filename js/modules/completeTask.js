/**
 * ==========================================
 * To-Do List Application
 * Complete Task Module
 * ==========================================
 */

const CompleteTask = {


    /**
     * Initialize complete task feature
     */
    init() {


        const taskList =
            document.getElementById("taskList");


        if (!taskList) return;


        taskList.addEventListener(
            "click",
            (event) => {


                const button =
                    event.target.closest(
                        "[data-action='complete']"
                    );


                if (!button) return;


                const taskItem =
                    button.closest(".task-item");


                const taskId =
                    Number(taskItem.dataset.id);


                this.toggleComplete(taskId);


            }
        );


    },


    /**
     * Toggle task completion status
     * @param {Number} id
     */
    toggleComplete(id) {


        const task =
            Storage.findTask(id);



        if (!task) {


            Utils.showNotification(
                "Task not found",
                "error"
            );


            return;

        }



        // Toggle status

        task.completed =
            !task.completed;



        // Update timestamp

        task.updatedAt =
            new Date().toISOString();



        // Save changes

        Storage.updateTask(
            id,
            task
        );



        // Refresh UI

        const tasks =
            Storage.getTasks();


        UI.refresh(tasks);



        // Notification message

        if(task.completed){


            Utils.showNotification(
                "Task marked as completed"
            );


        }else{


            Utils.showNotification(
                "Task moved back to pending"
            );


        }


    }


};


/**
 * Make module globally available
 */

window.CompleteTask = CompleteTask;