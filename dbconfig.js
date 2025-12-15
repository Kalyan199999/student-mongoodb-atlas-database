const mongoose = require('mongoose')

const connect = async ()=>{
    try 
    {
        const url = process.env.MONGO_URL 
        const connection =  await mongoose.connect( url )
        console.log("Database is connected! succesfully!");
        
    } 
    catch (error) 
    {
        console.log("Error:"+error);
        
    }
}

module.exports = connect