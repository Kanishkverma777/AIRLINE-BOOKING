const { AirportRepository } = require('../repositories');
const AppError = require('../utils/errors/app.error');
const airportRepository = new AirportRepository();
const { StatusCodes } = require('http-status-codes');


// To create a new airport object in the database

async function createAirport(data) {

    try {
        const airport = await airportRepository.create(data);
        return airport;

    } catch (error) {

        if (error.name == 'SequelizeValidationError' || error.name == 'SequelizeUniqueConstraintError') {

            let explanation = [];
            error.errors.forEach((err) => {
                explanation.push(err.message);
            });

            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        
        throw new AppError('Cannnot create a new airport object', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

// To get all airports object from the database

async function getAllAirports() {

    try {    
        
        const airports = await airportRepository.getAll();
        return airports;

    }catch(error) {
        throw new AppError('Cannnot fetch all airports', StatusCodes.INTERNAL_SERVER_ERROR);
    }

} 

// To get a single airport object from the database

async function getAirport(id) {

    try {    
        
        const airport = await airportRepository.get(id);
        return airport ;

    }catch(error) {
        if( error.statusCode == StatusCodes.NOT_FOUND) {
            throw new AppError('The airport you requested is not available', error.statusCode);
        }
        throw new AppError('Cannnot fetch all airports', StatusCodes.INTERNAL_SERVER_ERROR);
    }
    
} 

// To delete a single airport object from the database

async function destroyAirport( id ){

    try{

        const response = await airportRepository.destroy(id);
        return response ;

    }catch(error){

        if( error.statusCode == StatusCodes.NOT_FOUND) {
            throw new AppError('The airport you requested to delete is not available', error.statusCode);
        }
        throw new AppError('Cannnot fetch all airports', StatusCodes.INTERNAL_SERVER_ERROR);

    }

}

// To update a single airport object from the database

async function updateAirport( id , data ){

    try{

        const response = await airportRepository.update( id , data); 
        return response ;

    }catch(error){

        if( error.statusCode == StatusCodes.NOT_FOUND) {
            throw new AppError('The airport you requested to update is not available', error.statusCode);
        }
        throw new AppError('Cannnot fetch all airports', StatusCodes.INTERNAL_SERVER_ERROR);

    }

}

module.exports = {
    createAirport,
    getAllAirports,
    getAirport,
    destroyAirport,
    updateAirport
}