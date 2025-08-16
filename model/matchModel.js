import mongoose from 'mongoose';

const matchSchema = new mongoose.Schema ({
    tourId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Tour',
        required: true,
        index: true
    },
    startTime: {
        type: Date,
        required: true
    },
    format: {
        type: String,
        enum: {
            values: ['T20', 'ODI', 'Test'],
            message: 'The {VALUE} format is not supported'
        },
        required: true
    },
});

const Match = mongoose.model('Match', matchSchema);

export default Match