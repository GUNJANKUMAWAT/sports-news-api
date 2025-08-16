import express from 'express';
import { createMatch, getMatchesByTourName, getMatchDetails } from '../controller/matchController.js';
import {createSport, createTour, createNews, getNewsByMatch, getNewsByTour, getNewsBySport} from '../controller/newsController.js';

const router = express.Router();

router.get('/', (req, res)=>{
    res.status(200).json({message: 'Welcome to the Sports App API!'});
});

router.post('/sports', createSport);
router.post('/tours', createTour);
router.post('/matches', createMatch);

router.get('/matches/by-tour', getMatchesByTourName);
router.get('/matches/:matchId', getMatchDetails);

router.post('/news', createNews);
router.get('/news/match/:matchId', getNewsByMatch);
router.get('/news/tour/:tourId', getNewsByTour);
router.get('/news/sport/:sportId', getNewsBySport);

export default router;