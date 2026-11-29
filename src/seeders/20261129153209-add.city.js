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

    await queryInterface.bulkInsert("Cities", [
      {
        name: "Delhi",
        state: "Delhi",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Mumbai",
        state: "Maharashtra",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Bengaluru",
        state: "Karnataka",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Hyderabad",
        state: "Telangana",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Chennai",
        state: "Tamil Nadu",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Kolkata",
        state: "West Bengal",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Ahmedabad",
        state: "Gujarat",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Kochi",
        state: "Kerala",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Pune",
        state: "Maharashtra",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Guwahati",
        state: "Assam",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Dabolim",
        state: "Goa",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Lucknow",
        state: "Uttar Pradesh",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Jaipur",
        state: "Rajasthan",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Mopa",
        state: "Goa",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Bhubaneswar",
        state: "Odisha",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Thiruvananthapuram",
        state: "Kerala",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Patna",
        state: "Bihar",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Varanasi",
        state: "Uttar Pradesh",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Indore",
        state: "Madhya Pradesh",
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Chandigarh",
        state: "Chandigarh",
        country: "India",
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

    await queryInterface.bulkDelete("Cities", null, {});
  },
};
