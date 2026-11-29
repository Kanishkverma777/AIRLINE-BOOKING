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

    await queryInterface.bulkInsert("Airports", [
      {
        name: "Indira Gandhi International Airport",
        code: "DEL",
        address: "Palam, New Delhi, Delhi",
        cityId: 1,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Chhatrapati Shivaji Maharaj International Airport",
        code: "BOM",
        address: "Sahar, Andheri East, Mumbai, Maharashtra",
        cityId: 2,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Kempegowda International Airport",
        code: "BLR",
        address: "Devanahalli, Bengaluru, Karnataka",
        cityId: 3,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Rajiv Gandhi International Airport",
        code: "HYD",
        address: "Shamshabad, Hyderabad, Telangana",
        cityId: 4,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Chennai International Airport",
        code: "MAA",
        address: "Meenambakkam, Chennai, Tamil Nadu",
        cityId: 5,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Netaji Subhas Chandra Bose International Airport",
        code: "CCU",
        address: "Dum Dum, Kolkata, West Bengal",
        cityId: 6,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Sardar Vallabhbhai Patel International Airport",
        code: "AMD",
        address: "Hansol, Ahmedabad, Gujarat",
        cityId: 7,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Cochin International Airport",
        code: "COK",
        address: "Nedumbassery, Kochi, Kerala",
        cityId: 8,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Pune Airport",
        code: "PNQ",
        address: "Lohegaon, Pune, Maharashtra",
        cityId: 9,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Lokpriya Gopinath Bordoloi International Airport",
        code: "GAU",
        address: "Borjhar, Guwahati, Assam",
        cityId: 10,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Dabolim Airport",
        code: "GOI",
        address: "Dabolim, South Goa, Goa",
        cityId: 11,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Chaudhary Charan Singh International Airport",
        code: "LKO",
        address: "Amausi, Lucknow, Uttar Pradesh",
        cityId: 12,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Jaipur International Airport",
        code: "JAI",
        address: "Sanganer, Jaipur, Rajasthan",
        cityId: 13,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Manohar International Airport",
        code: "GOX",
        address: "Mopa, North Goa, Goa",
        cityId: 14,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Biju Patnaik International Airport",
        code: "BBI",
        address: "Airport Road, Bhubaneswar, Odisha",
        cityId: 15,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Thiruvananthapuram International Airport",
        code: "TRV",
        address: "Chacka, Thiruvananthapuram, Kerala",
        cityId: 16,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Jay Prakash Narayan International Airport",
        code: "PAT",
        address: "Sheikhpura, Patna, Bihar",
        cityId: 17,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Lal Bahadur Shastri International Airport",
        code: "VNS",
        address: "Babatpur, Varanasi, Uttar Pradesh",
        cityId: 18,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Devi Ahilya Bai Holkar Airport",
        code: "IDR",
        address: "Airport Road, Indore, Madhya Pradesh",
        cityId: 19,
        country: "India",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Shaheed Bhagat Singh International Airport",
        code: "IXC",
        address: "Mohali, Sahibzada Ajit Singh Nagar, Punjab",
        cityId: 20,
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

    await queryInterface.bulkDelete("Airports", null, {});
  },
};
