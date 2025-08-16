import mongoose from 'mongoose';

const tourSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, 'Name is mandatory'],
        unique: true,
        trim: true
    },
    sportId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Sport',
        required: true,
        index: true
    },
});

const Tour = mongoose.model("Tour", tourSchema);

export default Tour