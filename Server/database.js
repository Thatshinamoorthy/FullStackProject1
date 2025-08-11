const mongoose = require('mongoose');

const connectDB =  () =>{
    mongoose.connect(process.env.databaseUrl,{
        useNewUrlParser: true,
        useUnifiedTopology: true
    }).then((DBconnect)=>{
        console.log(DBconnect.connection.host);
        console.log("MongoDB connected");
    })
    .catch((err)=>
        {
            console.log(err);
        })
}

module.exports=connectDB;