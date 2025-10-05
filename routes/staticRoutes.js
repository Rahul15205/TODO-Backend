const express = require("express");
const router = express.Router();
const TODO = require("../model/todo");

router.get("/", async (req, res) => {
    if(!req.user) return res.redirect("/login");
    const todos = await TODO.find({createdBy : req.user._id});
    res.render("home", {todos});
})

router.get("/signup", (req, res) => {
    res.render("signup");
})

router.get("/login", (req, res) => {
    res.render("login");
})
module.exports = router;