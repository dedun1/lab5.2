const express = require('express');
const router = express.Router();

const {
   retrieveAllTrips
} = require('../controllers/TripController.js');

const tripRouter = express.Router();

tripRouter.route('/')
   .get(retrieveAllTrips); 

module.exports = tripRouter;