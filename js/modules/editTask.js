/**
 * ==========================================
 * To-Do List Application
 * Edit Task Module
 * ==========================================
 */

const EditTask = {


    /**
     * Initialize edit feature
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
                        "[data-action='edit']"
                    );


                if (!button) return;


                const taskItem =
                    button.closest(".task-item");


                const taskId =
                    Number(taskItem.dataset.id);


                this.edit(taskId);


            }
        );


    },


    /**
     * Edit an existing task
     * @param {Number} id
     */
    edit(id) {


        const task =
            Storage.findTask(id);



        if (!task) {


            Utils.showNotification(
                "Task not found",
                "error"
            );


            return;

        }



        // Ask for new title

        const newTitle =
            prompt(
                "Edit task title:",
                task.title
            );



        if(newTitle === null) {

            return;

        }



        const titleValidation =
            Validation.validateTitle(
                newTitle
            );



        if(!titleValidation.valid){


            Utils.showNotification(
                titleValidation.message,
                "error"
            );


            return;

        }



        // Update task

        task.title =
            Utils.cleanText(newTitle);



        task.updatedAt =
            new Date().toISOString();



        // Save changes

        Storage.updateTask(
            id,
            task
        );



        // Refresh display

        UI.refresh(
            Storage.getTasks()
        );



        Utils.showNotification(
            "Task updated successfully"
        );


    }


};


/**
 * Make module globally available
 */

window.EditTask = EditTask;