import mongoose from 'mongoose';

const newsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is mandatory'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Description is mandatory'],
        trim: true
    },
    matchId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Match',
        index: true,
        default: null
    },
    tourId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Tour',
        index: true,
        required: true
    },
    sportId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Sport',
        index: true,
        required: true
    },
}, {
    timestamps: true
});

const News = mongoose.model('News', newsSchema);

export default News