const { setUser } = require("../auth/auth");
const USER = require("../model/user");
const bcrypt = require("bcrypt");

async function handleSignUp(req, res) {
    const body = req.body;
    const userCheck = await USER.findOne({email : body.email});
    if(userCheck) return res.redirect("/signup?error=UserAlreadyExists");
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(body.password, salt);

    const user = await USER.create({
        name : body.name,
        email : body.email,
        password : hashedPassword
    })
    const token = setUser(user);
    res.cookie("uid", token);
    res.redirect("/");
}

async function handleLogin(req, res) {
    const body = req.body;
    const user = await USER.findOne({email : body.email});
    if(!user) return res.redirect("/login");
    const isMatch = await bcrypt.compare(body.password, user.password);
    if(!isMatch) return res.redirect("/login");
    const token = setUser(user);
    res.cookie("uid", token);
    res.redirect("/");
}

module.exports = {
    handleLogin,
    handleSignUp
}