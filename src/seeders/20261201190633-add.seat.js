"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {

    const airplanes = [
      // Airbus narrowbody aircraft (3-3)
      { id: 1, capacity: 144, columns: ["A", "B", "C", "D", "E", "F"], businessRows: 3 },
      { id: 2, capacity: 180, columns: ["A", "B", "C", "D", "E", "F"], businessRows: 4 },
      { id: 3, capacity: 186, columns: ["A", "B", "C", "D", "E", "F"], businessRows: 4 },
      { id: 4, capacity: 200, columns: ["A", "B", "C", "D", "E", "F"], businessRows: 4 },
      { id: 5, capacity: 232, columns: ["A", "B", "C", "D", "E", "F"], businessRows: 5 },

      // Airbus widebody
      { id: 6, capacity: 316, columns: ["A", "B", "C", "D", "E", "F", "G", "H", "J"], businessRows: 5, firstRows: 2 },

      // Boeing 737 aircraft (3-3)
      { id: 7, capacity: 149, columns: ["A", "B", "C", "D", "E", "F"], businessRows: 3 },
      { id: 8, capacity: 189, columns: ["A", "B", "C", "D", "E", "F"], businessRows: 4 },
      { id: 9, capacity: 189, columns: ["A", "B", "C", "D", "E", "F"], businessRows: 4 },
      { id: 10, capacity: 197, columns: ["A", "B", "C", "D", "E", "F"], businessRows: 4 },

      // Boeing 777 (3-4-3)
      { id: 11, capacity: 238, columns: ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K"], businessRows: 5, firstRows: 2 },
      { id: 12, capacity: 342, columns: ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K"], businessRows: 6, firstRows: 2 },

      // Boeing 787 (3-3-3)
      { id: 13, capacity: 256, columns: ["A", "B", "C", "D", "E", "F", "G", "H", "J"], businessRows: 5 },
      { id: 14, capacity: 299, columns: ["A", "B", "C", "D", "E", "F", "G", "H", "J"], businessRows: 5 },

      // ATR aircraft (2-2)
      { id: 15, capacity: 48, columns: ["A", "B", "C", "D"] },
      { id: 16, capacity: 74, columns: ["A", "B", "C", "D"] },
      { id: 17, capacity: 48, columns: ["A", "B", "C", "D"] },

      // Embraer aircraft (2-2)
      { id: 18, capacity: 88, columns: ["A", "B", "C", "D"], businessRows: 2 },
      { id: 19, capacity: 100, columns: ["A", "B", "C", "D"], businessRows: 2 },

      // Airbus A380 (3-4-3)
      { id: 20, capacity: 555, columns: ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K"], businessRows: 8, firstRows: 3 },
    ];

    const seats = [];

    for (const airplane of airplanes) {
      let count = 0;
      let row = 1;

      while (count < airplane.capacity) {

        for (const col of airplane.columns) {

          if (count >= airplane.capacity) break;

          let type = "ECONOMY";

          if (airplane.firstRows && row <= airplane.firstRows) {
            type = "FIRST";
          } else if (
            airplane.businessRows &&
            row <= airplane.businessRows + (airplane.firstRows || 0)
          ) {
            type = "BUSINESS";
          }

          seats.push({
            airplaneId: airplane.id,
            row: row,
            col: col,
            type: type,
            createdAt: new Date(),
            updatedAt: new Date(),
          });

          count++;
        }

        row++;
      }
    }

    await queryInterface.bulkInsert("Seats", seats, {});
  },

  async down(queryInterface, Sequelize) {

    const airplaneIds = Array.from(
      { length: 20 },
      (_, index) => index + 1
    );

    await queryInterface.bulkDelete(
      "Seats",
      {
        airplaneId: {
          [Sequelize.Op.in]: airplaneIds,
        },
      },
      {}
    );
  },
};