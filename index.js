require("dotenv").config();
const express = require("express");
const port = 8001;
const app = express();
const connectDB = require("./connect");
const todoRouter = require("./routes/todo");
const userRouter = require("./routes/user");
const staticRouter = require("./routes/staticRoutes");
const { restrictLoggedInUserOnly, checkAuth } = require("./middleware/auth");
const cookieParser = require("cookie-parser");
connectDB(process.env.MONGODB_URI);
app.use(express.urlencoded({extended : true}))
app.use(express.json());
app.use(cookieParser());

app.set("view engine", "ejs");
app.set("views", "views");

app.use("/todo", restrictLoggedInUserOnly, todoRouter);
app.use("/user", userRouter);
app.use("/", checkAuth, staticRouter);
app.listen(port, () => console.log(`Server Started at: http://localhost:${port}`))