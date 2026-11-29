"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
     */

    await queryInterface.bulkInsert("Flights", [
      {
        flightNumber: "6E-2035",
        airplaneId: 2,
        departureAirportId: "DEL",
        arrivalAirportId: "BOM",
        departureTime: "2026-12-05T06:30:00",
        arrivalTime: "2026-12-05T08:45:00",
        price: 4500,
        boardingGate: "A12",
        totalSeats: 180,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "AI-864",
        airplaneId: 8,
        departureAirportId: "BOM",
        arrivalAirportId: "BLR",
        departureTime: "2026-12-05T09:00:00",
        arrivalTime: "2026-12-05T10:45:00",
        price: 5200,
        boardingGate: "B04",
        totalSeats: 189,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "6E-512",
        airplaneId: 16,
        departureAirportId: "BLR",
        arrivalAirportId: "HYD",
        departureTime: "2026-12-06T07:15:00",
        arrivalTime: "2026-12-06T08:30:00",
        price: 3200,
        boardingGate: "C07",
        totalSeats: 74,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "AI-440",
        airplaneId: 6,
        departureAirportId: "DEL",
        arrivalAirportId: "MAA",
        departureTime: "2026-12-06T10:00:00",
        arrivalTime: "2026-12-06T12:45:00",
        price: 6100,
        boardingGate: "A08",
        totalSeats: 316,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "6E-721",
        airplaneId: 15,
        departureAirportId: "CCU",
        arrivalAirportId: "GAU",
        departureTime: "2026-12-07T08:30:00",
        arrivalTime: "2026-12-07T09:45:00",
        price: 3800,
        boardingGate: "D03",
        totalSeats: 48,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "AI-635",
        airplaneId: 4,
        departureAirportId: "HYD",
        arrivalAirportId: "COK",
        departureTime: "2026-12-07T13:00:00",
        arrivalTime: "2026-12-07T14:45:00",
        price: 4900,
        boardingGate: "B11",
        totalSeats: 200,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "6E-309",
        airplaneId: 3,
        departureAirportId: "LKO",
        arrivalAirportId: "JAI",
        departureTime: "2026-12-08T06:45:00",
        arrivalTime: "2026-12-08T08:15:00",
        price: 4100,
        boardingGate: "A05",
        totalSeats: 186,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "AI-772",
        airplaneId: 1,
        departureAirportId: "DEL",
        arrivalAirportId: "VNS",
        departureTime: "2026-12-08T11:30:00",
        arrivalTime: "2026-12-08T12:55:00",
        price: 3500,
        boardingGate: "C02",
        totalSeats: 144,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "6E-415",
        airplaneId: 7,
        departureAirportId: "PNQ",
        arrivalAirportId: "AMD",
        departureTime: "2026-12-09T15:00:00",
        arrivalTime: "2026-12-09T16:20:00",
        price: 3900,
        boardingGate: "D08",
        totalSeats: 149,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "AI-928",
        airplaneId: 5,
        departureAirportId: "GOX",
        arrivalAirportId: "DEL",
        departureTime: "2026-12-09T18:00:00",
        arrivalTime: "2026-12-09T20:30:00",
        price: 5800,
        boardingGate: "B06",
        totalSeats: 232,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "6E-821",
        airplaneId: 9,
        departureAirportId: "DEL",
        arrivalAirportId: "HYD",
        departureTime: "2026-12-10T06:00:00",
        arrivalTime: "2026-12-10T08:10:00",
        price: 4700,
        boardingGate: "A09",
        totalSeats: 189,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "AI-512",
        airplaneId: 14,
        departureAirportId: "BOM",
        arrivalAirportId: "DEL",
        departureTime: "2026-12-10T09:30:00",
        arrivalTime: "2026-12-10T11:40:00",
        price: 7200,
        boardingGate: "B07",
        totalSeats: 299,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "6E-634",
        airplaneId: 16,
        departureAirportId: "HYD",
        arrivalAirportId: "BLR",
        departureTime: "2026-12-11T07:00:00",
        arrivalTime: "2026-12-11T08:15:00",
        price: 3400,
        boardingGate: "C04",
        totalSeats: 74,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "AI-703",
        airplaneId: 11,
        departureAirportId: "DEL",
        arrivalAirportId: "BOM",
        departureTime: "2026-12-11T14:00:00",
        arrivalTime: "2026-12-11T16:15:00",
        price: 8500,
        boardingGate: "A14",
        totalSeats: 238,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "6E-456",
        airplaneId: 17,
        departureAirportId: "COK",
        arrivalAirportId: "TRV",
        departureTime: "2026-12-12T08:20:00",
        arrivalTime: "2026-12-12T09:15:00",
        price: 2900,
        boardingGate: "D05",
        totalSeats: 48,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "AI-829",
        airplaneId: 14,
        departureAirportId: "BLR",
        arrivalAirportId: "CCU",
        departureTime: "2026-12-12T12:00:00",
        arrivalTime: "2026-12-12T14:30:00",
        price: 6800,
        boardingGate: "B09",
        totalSeats: 299,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "6E-590",
        airplaneId: 18,
        departureAirportId: "JAI",
        arrivalAirportId: "LKO",
        departureTime: "2026-12-13T10:00:00",
        arrivalTime: "2026-12-13T11:20:00",
        price: 3600,
        boardingGate: "C08",
        totalSeats: 88,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "AI-615",
        airplaneId: 12,
        departureAirportId: "DEL",
        arrivalAirportId: "GAU",
        departureTime: "2026-12-13T16:00:00",
        arrivalTime: "2026-12-13T18:30:00",
        price: 7900,
        boardingGate: "A06",
        totalSeats: 342,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "6E-742",
        airplaneId: 19,
        departureAirportId: "AMD",
        arrivalAirportId: "PNQ",
        departureTime: "2026-12-14T07:30:00",
        arrivalTime: "2026-12-14T08:45:00",
        price: 3300,
        boardingGate: "D11",
        totalSeats: 100,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      {
        flightNumber: "AI-936",
        airplaneId: 20,
        departureAirportId: "BOM",
        arrivalAirportId: "DEL",
        departureTime: "2026-12-14T19:00:00",
        arrivalTime: "2026-12-14T21:20:00",
        price: 9500,
        boardingGate: "A03",
        totalSeats: 555,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */

    await queryInterface.bulkDelete("Flights", null, {});
  },
};
