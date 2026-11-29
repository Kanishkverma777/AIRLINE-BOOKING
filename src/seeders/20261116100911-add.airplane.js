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

    await queryInterface.bulkInsert(
      "Airplanes",
      [
        {
  model_no: "AirbusA319",
  capacity: 144,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "AirbusA320",
  capacity: 180,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "AirbusA320neo",
  capacity: 186,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "AirbusA321",
  capacity: 200,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "AirbusA321neo",
  capacity: 232,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "AirbusA350900",
  capacity: 316,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "Boeing737700",
  capacity: 149,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "Boeing737800",
  capacity: 189,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "Boeing737MAX8",
  capacity: 189,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "Boeing737MAX8200",
  capacity: 197,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "Boeing777200LR",
  capacity: 238,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "Boeing777300ER",
  capacity: 342,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "Boeing7878",
  capacity: 256,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "Boeing7879",
  capacity: 299,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "ATR42320",
  capacity: 48,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "ATR72600",
  capacity: 74,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "ATR42700",
  capacity: 48,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "EmbraerE175",
  capacity: 88,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "EmbraerE190",
  capacity: 100,
  createdAt: new Date(),
  updatedAt: new Date(),
},

{
  model_no: "AirbusA380",
  capacity: 555,
  createdAt: new Date(),
  updatedAt: new Date(),
},],{},);
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */

    await queryInterface.bulkDelete("Airplanes", null, {});

  },
};
