const { FlightRepository } = require('../repositories');
const AppError = require('../utils/errors/app.error');
const flightRepository = new FlightRepository();
const { StatusCodes } = require('http-status-codes');
const { compareTime } = require('../utils/helpers/dateTime.helper');



// To create a new flight object in the database

async function createFlight(data) {

    // Validate departure and arrival time
        if (!compareTime(data.departureTime, data.arrivalTime)) {
            throw new AppError(
                'Arrival time must be after departure time',
                StatusCodes.BAD_REQUEST
            );
        }

    try {

        // Create flight only after validation
        const flight = await flightRepository.create(data);
        return flight;

    } catch (error) {

        if (error.name == 'SequelizeValidationError' || error.name == 'SequelizeUniqueConstraintError' || error.name == 'SequelizeForeignKeyConstraintError') {

            let explanation = [];
            error.errors.forEach((err) => {
                explanation.push(err.message);
            });

            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        
        throw new AppError('Cannnot create a new flight object', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}


// To get all flights object from the database

async function getAllFlights(query) {

    let customFilter = {};

    // trips => DEL-BLR

    if (query.trips) {
        [departureAirportId, arrivalAirportId] = query.trips.split('-');
        customFilter.departureAirportId = departureAirportId;
        customFilter.arrivalAirportId = arrivalAirportId;
    
    }

    try {    
        
        const flights = await flightRepository.getAllFlights(customFilter);
        return flights;

    }catch(error) {
        throw new AppError('Cannnot fetch all flights', StatusCodes.INTERNAL_SERVER_ERROR);
    }

} 

module.exports = {
    createFlight,
    getAllFlights,
}