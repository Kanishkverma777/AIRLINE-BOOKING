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

/**
 * api : /api/v1/flights?trips=DEL-BLR
 * method : GET
 * access : PUBLIC
 * description : get all flights
 * query-params : { trips : 'DEL-BLR', price : '1000-5000', travellers : 200, tripDate : '2023-06-01' , sort : 'price_asc' }
 */

router.get('/', FlightController.getAllFlights);

/**
 * api : /api/v1/flights/:id
 * method : GET
 * access : PUBLIC
 * description : get a flight by id
 */  

router.get('/:id', FlightController.getFlight);


module.exports = router;