const mongoose = require("mongoose");

const todoSchema = mongoose.Schema({
    title : {
        type : String,
        required : true
    },
    description : {
        type : String,
    },
    completed : {
        type : Boolean,
        default : false
    },
    createdAt : {
        type : Date,
        default : mongoose.now
    },
    createdBy : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "users"
    }
})

const TODO = mongoose.model("todo", todoSchema);

module.exports = TODO;