import Tour from '../model/tourModel.js';
import Match from '../model/matchModel.js';

export const createMatch = async (req, res, next) => {
    try{
        const {tourId, startTime, format} = req.body;
        const newMatch = await Match.create({tourId, startTime, format});
        res.status(201).json(newMatch);
    } catch(error){
        next(error);
    }
};

export const getMatchesByTourName = async (req, res, next) => {
    try{
        const {tourName} = req.query;
        if (!tourName) {
            return res.status(400).json({message: 'Query parameter Tour Name is mandatory'});
        }
        const tour = await Tour.findOne({name: tourName}).lean();
        if (!tour){
            return res.status(404).json({message: 'Tour not found'});
        }
        const matches = await Match.find({tourId: tour._id}).lean();
        res.status(200).json({matches});
    } catch(error){
        next(error);
    }
};

export const getMatchDetails = async (req, res, next) => {
    try{
        const {matchId} = req.params;
        const match = await Match.findById(matchId)
            .populate('tourId', 'name')
            .lean();
        if (!match){
            return res.status(404).json({message: 'Match not found'});
        }    
        res.status(200).json({match});
    } catch(error){
        next(error);
    }
};