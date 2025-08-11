const app = require('./app');
const DataBase = require('./database');
const dotenv = require('dotenv');
dotenv.config();

DataBase();

app.listen(process.env.PORT,()=>{
    console.log("server is Running!!!");
})