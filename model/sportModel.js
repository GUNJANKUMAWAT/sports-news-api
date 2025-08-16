import mongoose from 'mongoose';

const sportSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, 'Name is mandatory'],
        unique: true, 
        trim: true
    },
});

const Sport = mongoose.model("Sport", sportSchema);

export default Sport