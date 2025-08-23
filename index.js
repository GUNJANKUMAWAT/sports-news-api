import express from 'express';
import 'dotenv/config';
import mongoose from 'mongoose';
import router from './route/apiRoutes.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({extended: true}));

async function main(){
    await mongoose.connect(process.env.MONGO_URI)
    try{
        console.log('Connected to MongoDB Successfully...!')
        
        app.listen(port, ()=>{
            console.log(`Server started on port ${port}`)
        })
    } catch(err) {
        console.log(`Database connection error: ${err.message}`);
        process.exit(1);
    }
}
main()

app.use('/api', router);

const errorHandler = (err, req, res, next)=> {
    console.log(err);

    if (err.name === 'ValidationError'){
        const errors = Object.values(err.errors).map(element => element.message);
        return res.status(400).json({message: 'Validation Error', errors});
    }

    if (err.code && err.code === 11000){
        const area = Object.keys(err.keyValue);
        return res.status(409).json({message: `This ${area} is already connected to an existing account`});
    }

    let statusCode;
    if (res.statusCode && statusCode >= 400){
        statusCode = res.statusCode;
    } else {
        statusCode = 500;
    }

    res.status(statusCode).json({
        message: err.message || 'An internal server error occured'
    });
};

app.use(errorHandler);