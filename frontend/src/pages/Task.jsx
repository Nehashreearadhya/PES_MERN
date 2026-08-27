import React, { useState } from "react";

import {
    createTask,
    getTask,
    getTaskById,
    updateTask,
    deleteTask
} from "../api/taskApi";


const Task = () => {

    // =====================================================
    // CREATE TASK
    // =====================================================

    const [createForm, setCreateForm] = useState({
        title: "",
        description: ""
    });


    // =====================================================
    // UPDATE TASK
    // =====================================================

    const [updateForm, setUpdateForm] = useState({
        id: "",
        title: "",
        description: ""
    });

    const [updatedTask, setUpdatedTask] = useState(null);


    // =====================================================
    // GET TASK BY ID
    // =====================================================

    const [getId, setGetId] = useState("");

    const [foundTask, setFoundTask] = useState(null);


    // =====================================================
    // GET ALL TASKS
    // =====================================================

    const [tasks, setTasks] = useState([]);

    const [showAllTasks, setShowAllTasks] = useState(false);


    // =====================================================
    // DELETE TASK
    // =====================================================

    const [deleteId, setDeleteId] = useState("");


    // =====================================================
    // MESSAGE
    // =====================================================

    const [message, setMessage] = useState("");

    const [messageType, setMessageType] = useState("");


    // =====================================================
    // CREATE FORM CHANGE
    // =====================================================

    const handleCreateChange = (e) => {

        setCreateForm({
            ...createForm,
            [e.target.name]: e.target.value
        });

    };


    // =====================================================
    // UPDATE FORM CHANGE
    // =====================================================

    const handleUpdateChange = (e) => {

        setUpdateForm({
            ...updateForm,
            [e.target.name]: e.target.value
        });

    };


    // =====================================================
    // CREATE TASK
    // =====================================================

    const handleCreate = async (e) => {

        e.preventDefault();

        setMessage("");
        setMessageType("");

        try {

            const data = await createTask({
                title: createForm.title.trim(),
                description: createForm.description.trim()
            });

            console.log("Created Task:", data);

            setMessage(
                "Task created successfully ✅"
            );

            setMessageType("success");

            // Clear form
            setCreateForm({
                title: "",
                description: ""
            });

            /*
                If All Tasks is currently visible,
                automatically add the newly created task
                to the list.
            */

            const newTask = data.task || data;

            if (
                newTask &&
                newTask._id &&
                showAllTasks
            ) {

                setTasks((previousTasks) => [
                    ...previousTasks,
                    newTask
                ]);

            }

        } catch (error) {

            console.log(
                "CREATE ERROR:",
                error
            );

            setMessage(
                error.response?.data?.message ||
                "Failed to create task ❌"
            );

            setMessageType("error");
        }
    };


    // =====================================================
    // UPDATE TASK
    // =====================================================

    const handleUpdate = async (e) => {

        e.preventDefault();

        setMessage("");
        setMessageType("");
        setUpdatedTask(null);

        const id = updateForm.id.trim();

        if (!id) {

            setMessage(
                "Please enter Task ID ❌"
            );

            setMessageType("error");

            return;
        }


        try {

            const data = await updateTask(
                id,
                {
                    title: updateForm.title.trim(),
                    description: updateForm.description.trim()
                }
            );

            console.log(
                "Updated Task:",
                data
            );


            /*
                Backend may return:

                {
                    task: {...}
                }

                OR

                {
                    _id: "...",
                    title: "...",
                    description: "..."
                }
            */

            const task = data.task || data;


            // Show updated task on webpage
            setUpdatedTask(task);


            setMessage(
                "Task updated successfully ✅"
            );

            setMessageType("success");


            // Update task in All Tasks list
            setTasks((previousTasks) =>
                previousTasks.map((oldTask) =>
                    oldTask._id === task._id
                        ? task
                        : oldTask
                )
            );


            // Clear update form
            setUpdateForm({
                id: "",
                title: "",
                description: ""
            });


        } catch (error) {

            console.log(
                "UPDATE ERROR:",
                error
            );


            if (error.response?.status === 404) {

                setMessage(
                    "Task not found ❌"
                );

            } else {

                setMessage(
                    error.response?.data?.message ||
                    "Task update failed ❌"
                );

            }

            setMessageType("error");
        }
    };


    // =====================================================
    // GET TASK BY ID
    // =====================================================

    const handleGetById = async (e) => {

        e.preventDefault();

        setMessage("");
        setMessageType("");
        setFoundTask(null);

        const id = getId.trim();


        if (!id) {

            setMessage(
                "Please enter Task ID ❌"
            );

            setMessageType("error");

            return;
        }


        try {

            const data = await getTaskById(id);

            console.log(
                "Task By ID:",
                data
            );


            const task = data.task || data;


            setFoundTask(task);


            setMessage(
                "Task found successfully ✅"
            );

            setMessageType("success");


        } catch (error) {

            console.log(
                "GET BY ID ERROR:",
                error
            );


            setFoundTask(null);


            if (error.response?.status === 404) {

                setMessage(
                    "Task not found ❌"
                );

            } else {

                setMessage(
                    error.response?.data?.message ||
                    "Failed to get task ❌"
                );

            }

            setMessageType("error");
        }
    };


    // =====================================================
    // GET ALL TASKS
    // =====================================================

    const handleGetAll = async () => {

        setMessage("");
        setMessageType("");


        try {

            const data = await getTask();

            console.log(
                "All Tasks:",
                data
            );


            /*
                Your backend is currently returning:

                [
                    {...},
                    {...},
                    {...}
                ]

                So we check whether data is an array.

                This fixes the "No Tasks Found" problem.
            */

            if (Array.isArray(data)) {

                setTasks(data);

            } else {

                setTasks(data.tasks || []);

            }


            // Show the task list only after button click
            setShowAllTasks(true);


            setMessage(
                "All tasks displayed successfully ✅"
            );

            setMessageType("success");


        } catch (error) {

            console.log(
                "GET ALL ERROR:",
                error
            );


            setMessage(
                error.response?.data?.message ||
                "Failed to get all tasks ❌"
            );

            setMessageType("error");
        }
    };


    // =====================================================
    // DELETE TASK
    // =====================================================

    const handleDelete = async (e) => {

        e.preventDefault();

        setMessage("");
        setMessageType("");


        const id = deleteId.trim();


        if (!id) {

            setMessage(
                "Please enter Task ID ❌"
            );

            setMessageType("error");

            return;
        }


        try {

            const data = await deleteTask(id);

            console.log(
                "Deleted Task:",
                data
            );


            setMessage(
                "Task deleted successfully ✅"
            );

            setMessageType("success");


            // Clear delete input
            setDeleteId("");


            /*
                Remove deleted task from
                the currently displayed list.
            */

            setTasks((previousTasks) =>
                previousTasks.filter(
                    (task) => task._id !== id
                )
            );


            // Remove from Get By ID display
            if (
                foundTask &&
                foundTask._id === id
            ) {

                setFoundTask(null);

            }


            // Remove from Updated Task display
            if (
                updatedTask &&
                updatedTask._id === id
            ) {

                setUpdatedTask(null);

            }


        } catch (error) {

            console.log(
                "DELETE ERROR:",
                error
            );


            if (error.response?.status === 404) {

                setMessage(
                    "Task not found ❌"
                );

            } else {

                setMessage(
                    error.response?.data?.message ||
                    "Delete failed ❌"
                );

            }

            setMessageType("error");
        }
    };


    // =====================================================
    // JSX
    // =====================================================

    return (

        <div className="task-page">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="task-header">

                <h1>
                    Task Management
                </h1>

                <p>
                    Create, update, view and delete your tasks
                </p>

            </div>


            {/* =================================================
                MESSAGE
            ================================================= */}

            {message && (

                <div
                    className={
                        messageType === "success"
                            ? "message success"
                            : "message error"
                    }
                >

                    {message}

                </div>

            )}


            {/* =================================================
                CREATE TASK
            ================================================= */}

            <section className="task-section">

                <h2>
                    Create Task
                </h2>


                <form onSubmit={handleCreate}>


                    <div className="form-group">

                        <label>
                            Title
                        </label>


                        <input
                            type="text"
                            name="title"
                            value={createForm.title}
                            onChange={handleCreateChange}
                            placeholder="Enter task title"
                            required
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            Description
                        </label>


                        <textarea
                            name="description"
                            value={createForm.description}
                            onChange={handleCreateChange}
                            placeholder="Enter task description"
                            required
                        />

                    </div>


                    <button
                        type="submit"
                        className="create-btn"
                    >

                        Create Task

                    </button>


                </form>

            </section>


            {/* =================================================
                UPDATE TASK
            ================================================= */}

            <section className="task-section">

                <h2>
                    Update Task
                </h2>


                <form onSubmit={handleUpdate}>


                    <div className="form-group">

                        <label>
                            Task ID
                        </label>


                        <input
                            type="text"
                            name="id"
                            value={updateForm.id}
                            onChange={handleUpdateChange}
                            placeholder="Enter Task ID"
                            required
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            New Title
                        </label>


                        <input
                            type="text"
                            name="title"
                            value={updateForm.title}
                            onChange={handleUpdateChange}
                            placeholder="Enter new title"
                            required
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            New Description
                        </label>


                        <textarea
                            name="description"
                            value={updateForm.description}
                            onChange={handleUpdateChange}
                            placeholder="Enter new description"
                            required
                        />

                    </div>


                    <button
                        type="submit"
                        className="update-btn"
                    >

                        Update Task

                    </button>


                </form>


                {/* =================================================
                    UPDATED TASK RESULT
                ================================================= */}

                {updatedTask && (

                    <div className="result-card">

                        <h3>
                            Updated Task
                        </h3>


                        <p>
                            <strong>
                                ID:
                            </strong>

                            {" "}

                            {updatedTask._id}

                        </p>


                        <p>
                            <strong>
                                Title:
                            </strong>

                            {" "}

                            {updatedTask.title}

                        </p>


                        <p>
                            <strong>
                                Description:
                            </strong>

                            {" "}

                            {updatedTask.description}

                        </p>


                        {updatedTask.updatedAt && (

                            <p>

                                <strong>
                                    Updated:
                                </strong>

                                {" "}

                                {new Date(
                                    updatedTask.updatedAt
                                ).toLocaleString()}

                            </p>

                        )}

                    </div>

                )}

            </section>


            {/* =================================================
                GET TASK BY ID
            ================================================= */}

            <section className="task-section">

                <h2>
                    Get Task By ID
                </h2>


                <form onSubmit={handleGetById}>


                    <div className="form-group">

                        <label>
                            Task ID
                        </label>


                        <input
                            type="text"
                            value={getId}
                            onChange={(e) =>
                                setGetId(e.target.value)
                            }
                            placeholder="Enter Task ID"
                            required
                        />

                    </div>


                    <button
                        type="submit"
                        className="get-btn"
                    >

                        Get Task

                    </button>


                </form>


                {/* =================================================
                    TASK INFORMATION
                ================================================= */}

                {foundTask && (

                    <div className="result-card">

                        <h3>
                            Task Information
                        </h3>


                        <p>

                            <strong>
                                ID:
                            </strong>

                            {" "}

                            {foundTask._id}

                        </p>


                        <p>

                            <strong>
                                Title:
                            </strong>

                            {" "}

                            {foundTask.title}

                        </p>


                        <p>

                            <strong>
                                Description:
                            </strong>

                            {" "}

                            {foundTask.description}

                        </p>


                        {foundTask.createdAt && (

                            <p>

                                <strong>
                                    Created:
                                </strong>

                                {" "}

                                {new Date(
                                    foundTask.createdAt
                                ).toLocaleString()}

                            </p>

                        )}


                        {foundTask.updatedAt && (

                            <p>

                                <strong>
                                    Updated:
                                </strong>

                                {" "}

                                {new Date(
                                    foundTask.updatedAt
                                ).toLocaleString()}

                            </p>

                        )}

                    </div>

                )}

            </section>


            {/* =================================================
                GET ALL TASKS
            ================================================= */}

            <section className="task-section">

                <h2>
                    All Tasks
                </h2>


                <button
                    onClick={handleGetAll}
                    className="get-all-btn"
                >

                    Get All Tasks

                </button>


                {/* 
                    IMPORTANT:

                    Tasks are NOT displayed initially.

                    They appear only after clicking
                    "Get All Tasks".
                */}

                {showAllTasks && (

                    <div className="task-list">


                        {tasks.length === 0 ? (

                            <div className="result-card">

                                <h3>
                                    No Tasks Found
                                </h3>

                                <p>
                                    There are no tasks in the database.
                                </p>

                            </div>

                        ) : (

                            tasks.map((task, index) => (

                                <div
                                    className="result-card"
                                    key={task._id}
                                >


                                    <h3>
                                        Task {index + 1}
                                    </h3>


                                    <p>

                                        <strong>
                                            ID:
                                        </strong>

                                        {" "}

                                        {task._id}

                                    </p>


                                    <p>

                                        <strong>
                                            Title:
                                        </strong>

                                        {" "}

                                        {task.title}

                                    </p>


                                    <p>

                                        <strong>
                                            Description:
                                        </strong>

                                        {" "}

                                        {task.description}

                                    </p>


                                    {task.createdAt && (

                                        <p>

                                            <strong>
                                                Created:
                                            </strong>

                                            {" "}

                                            {new Date(
                                                task.createdAt
                                            ).toLocaleString()}

                                        </p>

                                    )}


                                    {task.updatedAt && (

                                        <p>

                                            <strong>
                                                Updated:
                                            </strong>

                                            {" "}

                                            {new Date(
                                                task.updatedAt
                                            ).toLocaleString()}

                                        </p>

                                    )}

                                </div>

                            ))

                        )}

                    </div>

                )}

            </section>


            {/* =================================================
                DELETE TASK
            ================================================= */}

            <section className="task-section">

                <h2>
                    Delete Task
                </h2>


                <form onSubmit={handleDelete}>


                    <div className="form-group">

                        <label>
                            Task ID
                        </label>


                        <input
                            type="text"
                            value={deleteId}
                            onChange={(e) =>
                                setDeleteId(e.target.value)
                            }
                            placeholder="Enter Task ID"
                            required
                        />

                    </div>


                    <button
                        type="submit"
                        className="delete-btn"
                    >

                        Delete Task

                    </button>


                </form>

            </section>


        </div>
    );
};


export default Task;