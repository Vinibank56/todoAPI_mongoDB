const mongoose = require('mongoose');


const connect_db = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("mongoDB connected successfully");
    }
    catch(error){
        console.log("an error occured while trying to connect to mongoDB");
        console.error(error);
        process.exit(1);
    }
};

module.exports = connect_db;