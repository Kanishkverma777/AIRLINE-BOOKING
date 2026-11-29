const express = require('express');
const { infoController } = require('../../controllers');
const AirplaneRoute = require('./airplane.route');
const CityRoute = require('./city.route');
const AirportRoute = require('./airport.route');
const FlightRoute = require('./flight.route');

const router = express.Router();

router.get('/info', infoController.info);
router.use('/airplanes', AirplaneRoute);
router.use('/cities', CityRoute);
router.use('/airports', AirportRoute);
router.use('/flights', FlightRoute);



module.exports = router;