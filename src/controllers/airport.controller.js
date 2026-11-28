const { error } = require('winston');
const { AirportService } = require('../services');
const { StatusCodes } = require('http-status-codes');
const { successResponse , errorResponse } = require ('../utils/common');

/**
 * POST : /airports
 * req-body : { name : 'indira gandhi international airport', code : 'DEL', address : 'new delhi' , cityId : 1, country : 'india' }
 */

async function createAirport(req, res) {

    try{ 

        const airport = await AirportService.createAirport({
            name : req.body.name,
            code : req.body.code,
            address : req.body.address,
            cityId : req.body.cityId,
            country : req.body.country
        });

        successResponse.data = airport;

        return res
                .status(StatusCodes.CREATED)
                .json( successResponse );

    } catch(error){ 

        errorResponse.error = error;
        return res
                .status(error.statusCode)
                .json( errorResponse );
    }  
}

/**
 * GET : /airports
 */

async function getAllAirports(req, res) {

    try{ 

        const airports = await AirportService.getAllAirports();
        successResponse.data = airports;
        return res
                .status(StatusCodes.OK)
                .json( successResponse );

    }catch(error){
        errorResponse.error = error;
        return res
                .status(error.statusCode)
                .json( errorResponse );
    }
}

/**
 * GET : /airports/:id
 * req-params : { id : 1 }
 */

async function getAirport(req, res) {

    try{ 

        const airport = await AirportService.getAirport(req.params.id);
        successResponse.data = airport;
        return res
                .status(StatusCodes.OK)
                .json( successResponse );

    }catch(error){
        errorResponse.error = error;
        return res
                .status(error.statusCode)
                .json( errorResponse );
    }
}

/**
 * DELETE : /airports/:id
 * req-params : { id : 1 }
 */

async function destroyAirport(req, res) {

    try{ 

        const response = await AirportService.destroyAirport(req.params.id);
        successResponse.data = response;
        return res
                .status(StatusCodes.OK)
                .json( successResponse );

    }catch(error){
        errorResponse.error = error;
        return res
                .status(error.statusCode)
                .json( errorResponse );
    }
}

/**
 * PATCH : /airports/:id
 * req-params : { id : 1 }
 * req-body : { name : 'Indira Gandhi International Airport', code : 'IGI', address : 'New Delhi', cityId : 1, country : 'india' }
 */

async function updateAirport(req, res) {

    try{ 

        const response = await AirportService.updateAirport( 
            req.params.id , 
            req.body
        );
        successResponse.data = response;
        return res
                .status(StatusCodes.OK)
                .json( successResponse );

    }catch(error){
        errorResponse.error = error;
        return res
                .status(error.statusCode)
                .json( errorResponse );
    }
}

module.exports = {
    createAirport,
    destroyAirport,
    getAirport,
    getAllAirports,
    updateAirport
}