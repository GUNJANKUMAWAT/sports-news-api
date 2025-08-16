import News from "../model/newsModel.js";
import Match from "../model/matchModel.js";
import Tour from "../model/tourModel.js";
import Sport from "../model/sportModel.js";

export const createSport = async(req, res, next)=>{
    try{
        const {name} = req.body;
        const newSport = await Sport.create({name});
        res.status(201).json(newSport);
    } catch(error){
        next(error);
    }
};

export const createTour = async(req, res, next)=>{
    try{
        const {name, sportId} = req.body;
        const newTour = await Tour.create({name, sportId});
        res.status(201).json(newTour);
    } catch(error){
        next(error);
    }
}

export const createNews = async (req, res, next) => {
    try{
        const {title, description, matchId, tourId} = req.body;
        let sportId;
        let finalTourId = tourId;

        if (!title || !description){
            return res.status(400).json({message: 'Title and Description are required'});
        }
        if ((!matchId && !tourId) || (matchId && tourId)) {
            return res.status(400).json({message: 'Please provide either a matchId or a tourId, but not both'});
        }

        if (matchId){
            const match = await Match.findById(matchId).populate('tourId');
            if (!match) return res.status(404).json({message: 'Match not found'});
            finalTourId = match.tourId._id;
            sportId = match.tourId.sportId;
        } else {
            const tour = await Tour.findById(tourId);
            if (!tour) return res.status(404).json({message: 'Tour not found'});
            sportId = tour.sportId;
        }

        const newsItem = await News.create({
            title,
            description,
            matchId: matchId|| null,
            tourId: finalTourId,
            sportId
        });
        res.status(201).json(newsItem);
    } catch (error){
        next(error);
    }
};

export const getNewsByMatch = async (req, res, next) => {
    try{
        const {matchId} = req.params;
        const news = await News.find({matchId}).lean();
        res.status(200).json({news});
    } catch(error){
        next(error);
    }
};

export const getNewsByTour = async (req, res, next) => {
    try{
        const {tourId} = req.params;
        const news = await News.find({tourId}).lean();
        res.status(200).json({news});
    } catch(error){
        next(error);
    }
};

export const getNewsBySport = async (req, res, next)=>{
    try{
        const {sportId} = req.params;
        const news = await News.find({sportId}).lean();
        res.status(200).json({news});
    } catch(error){
        next(error);
    }
};