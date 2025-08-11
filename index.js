let express = require('express');

let mongoose = require('mongoose');
let cors = require('cors');
let app = express();
app.use(express.json());
app.use(cors())
const enquiryRouter = require('./App/routes/web/enquiryRoutes');

require('dotenv').config();

// Importing routes

app.use('/api/website/enquiry', enquiryRouter);

//Connection with Mongoose
mongoose.connect(process.env.DBURL).then(() =>{
    console.log("DATABASE CONNECT SUCCESFULLY")
    app.listen(process.env.PORT || 3000 , () =>{ //localhost:8020/api/website/enquiry/insert
        console.log('Server is running');
    })
}).catch((err) =>{
    console.log(err)
})