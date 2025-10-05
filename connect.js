const mongoose = require("mongoose");

async function connectDB(url) {
    mongoose.connect(url)
    .then(() => console.log("MongoDb Connected"))
    .catch((err) => console.log("MongoDb Not connected", err));
}
module.exports = connectDB;
