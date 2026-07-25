/**
 * ==========================================
 * To-Do List Application
 * Delete Task Module
 * ==========================================
 */

const DeleteTask = {


    /**
     * Initialize delete feature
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
                        "[data-action='delete']"
                    );



                if (!button) return;



                const taskItem =
                    button.closest(".task-item");



                const taskId =
                    Number(taskItem.dataset.id);



                this.delete(taskId);



            }
        );


    },



    /**
     * Delete a task
     * @param {Number} id
     */
    delete(id) {


        const task =
            Storage.findTask(id);



        if (!task) {


            Utils.showNotification(
                "Task not found",
                "error"
            );


            return;

        }



        // Confirmation before deletion

        const confirmed =
            Utils.confirmAction(
                `Delete "${task.title}"?`
            );



        if(!confirmed){

            return;

        }



        // Remove task from storage

        const deleted =
            Storage.deleteTask(id);



        if(deleted){


            // Refresh interface

            UI.refresh(
                Storage.getTasks()
            );



            Utils.showNotification(
                "Task deleted successfully"
            );


        }else{


            Utils.showNotification(
                "Unable to delete task",
                "error"
            );


        }


    }


};


/**
 * Make module globally available
 */

window.DeleteTask = DeleteTask;