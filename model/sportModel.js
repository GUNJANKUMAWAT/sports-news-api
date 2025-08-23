import mongoose from 'mongoose';

const sportSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, 'Name is mandatory'], 
        trim: true
    },
});

sportSchema.index(
    {name: 1},
    {
        unique: true,
        collation: { locale: 'en', strength: 2 }
    }
);

const Sport = mongoose.model("Sport", sportSchema);

export default Sport