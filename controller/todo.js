const TODO = require("../model/todo");

async function createTodo(req, res) {
    const body = req.body;
    const todo = await TODO.create({
        title : body.title,
        description : body.description,
        completed : body.completed === "on" ,
        createdBy : req.user._id
    })
    return res.render("home", {
        title : todo.title,
        description : todo.description,
        completed : todo.completed
    });
}

async function getTodoById(req, res) {
    const id = req.params.id;
    const todo = await TODO.findById(id);
    return res.json(todo);
}

async function getAllTodo(req, res) {
    const todos = await TODO.find({});
    return res.json(todos);
}

async function updateTodoById(req, res) {
    const id = req.params.id;
    const body = req.body;
    const todo = await TODO.findByIdAndUpdate(
        id,
        {
            title : body.title,
            description : body.description,
            completed : body.completed
        },
        {new : true} //returns updated value
    )
    return res.json(todo);
}

async function deleteTodoById(req, res) {
    const id = req.params.id;
    const todo = await TODO.findByIdAndDelete(id);
    return res.json(todo);
}

module.exports = {
    createTodo,
    getTodoById,
    getAllTodo,
    updateTodoById,
    deleteTodoById
}