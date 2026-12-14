
require("dotenv").config();

const app = require('./app')

const connectDB = require('./src/config/db')



const port = process.env.PORT || 5000;



connectDB();

app.listen(port, '0.0.0.0', ()=>{
    console.log(`Server is runing on port ${port}`);
});
    





