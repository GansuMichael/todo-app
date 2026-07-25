/**
 * ==========================================
 * To-Do List Application
 * Add Task Module
 * ==========================================
 */

const AddTask = {


    /**
     * Initialize Add Task feature
     */
    init() {


        const addButton =
            document.getElementById("addTaskBtn");


        if (!addButton) return;


        addButton.addEventListener(
            "click",
            () => {

                this.handleAddTask();

            }
        );


        // Allow pressing Enter to add task

        const input =
            document.getElementById("taskTitle");


        if(input){

            input.addEventListener(
                "keypress",
                (event)=>{


                    if(event.key === "Enter"){

                        this.handleAddTask();

                    }


                }
            );

        }

    },


    /**
     * Handle creating a new task
     */
    handleAddTask() {


        const title =
            UI.getTaskInput();



        // Validate title

        const validation =
            Validation.validateTitle(title);



        if(!validation.valid){


            Utils.showNotification(
                validation.message,
                "error"
            );


            return;

        }



        // Create new Task object

        const task =
            new Task(
                title
            );



        // Convert to plain object

        const taskData =
            task.toJSON();



        // Save task

        Storage.addTask(taskData);



        // Refresh UI

        const tasks =
            Storage.getTasks();


        UI.refresh(tasks);



        // Clear input

        UI.clearTaskForm();



        // Notification

        Utils.showNotification(
            "Task added successfully"
        );


    }


};


/**
 * Make module globally available
 */

window.AddTask = AddTask;