const express = require('express');
const router = express.Router();
const { AirportController } = require('../../controllers');
const { AirportMiddleware } = require('../../middleware')

/**
 * api : /api/v1/airports
 * method : POST
 * access : PUBLIC
 * description : create a new airport
 */

router.post('/',AirportMiddleware.validateCreateRequest, AirportController.createAirport);

/**
 * api : /api/v1/airports
 * method : GET
 * access : PUBLIC
 * description : get all airports
 */

router.get('/', AirportController.getAllAirports);

/**
 * api : /api/v1/airports/:id
 * method : GET
 * access : PUBLIC
 * description : get a airport by id
 */

router.get('/:id', AirportController.getAirport);

/**
 * api : /api/v1/airports/:id
 * method : DELETE
 * access : PUBLIC
 * description : delete a airport by id
 */

router.delete('/:id', AirportController.destroyAirport);

/**
 * api : /api/v1/airports/:id
 * method : PATCH
 * access : PUBLIC
 * description : update a airport by id
 */

router.patch('/:id', AirportController.updateAirport);


module.exports = router;