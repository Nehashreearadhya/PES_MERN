const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.Mongo_URL);

        console.log("DB connected Successfully");
    }
    catch (error) {
        console.log(error);
    }
};

module.exports = connectDB;