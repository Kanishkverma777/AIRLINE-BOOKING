const express = require('express');
const router = express.Router();
const { FlightController } = require('../../controllers');
const { FlightMiddleware } = require('../../middleware')

/**
 * api : /api/v1/flights
 * method : POST
 * access : PUBLIC
 * description : create a new flight
 */

router.post('/',FlightMiddleware.validateCreateRequest, FlightController.createFlight);


module.exports = router;