import api from "./axios";


// CREATE
export const createTask = async (form) => {

    const response = await api.post(
        "/create",
        form
    );

    return response.data;
};


// GET ALL
export const getTask = async () => {

    const response = await api.get(
        "/getTask"
    );

    return response.data;
};


// GET BY ID
export const getTaskById = async (id) => {

    const response = await api.get(
        `/getTask/${id.trim()}`
    );

    return response.data;
};


// UPDATE
export const updateTask = async (id, form) => {

    const response = await api.put(
        `/updateTask/${id.trim()}`,
        form
    );

    return response.data;
};


// DELETE
export const deleteTask = async (id) => {

    const response = await api.delete(
        `/deleteTask/${id.trim()}`
    );

    return response.data;
};