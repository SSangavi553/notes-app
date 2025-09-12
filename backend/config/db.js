const mongoose = require('mongoose');
require('dotenv').config()


const connectDb = async () => {
    try{
        const mongouri = process.env.MONGODB_URI;
        // useNewUrlParse: true
        // useUnifiedTopology: true
        
        if(!mongouri)
        {
            throw new Error("MongoDb connect is failed")
        }

        const conn = await mongoose.connect(mongouri)
        console.log('mongodb connected')
    }catch(err){
        console.log(`error: ${err.message}`)
        process.exit(1)
    }

    // try{
    //     const conn=await mongoose.connect(process.env.MONGODB_URI);
    //     console.log("Mongodb connected")
    // }
    //  catch(error){
    //     console.log("Mongodb error")
    //     process.exit(1)
    //  }

}

module.exports = connectDb
