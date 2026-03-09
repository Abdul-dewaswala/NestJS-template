'use strict';
const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const hashedPassword = await bcrypt.hash('Password123', 10);

    const [users] = await queryInterface.bulkInsert(
      'users',
      [
        {
          username: 'admin',
          email: 'admin@example.com',
          password: hashedPassword,
          firstname: 'Admin',
          lastname: 'User',
          verified_at: new Date(),
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          username: 'johndoe',
          email: 'john@example.com',
          password: hashedPassword,
          firstname: 'John',
          lastname: 'Doe',
          verified_at: new Date(),
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      { returning: true },
    );

    await queryInterface.bulkInsert('user_details', [
      {
        user_id: 1,
        gender: 'male',
        dob: '1990-01-01',
        phone: '+1234567890',
        city: 'New York',
        state: 'NY',
        country: 'US',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        user_id: 2,
        gender: 'male',
        dob: '1995-06-15',
        phone: '+0987654321',
        city: 'Los Angeles',
        state: 'CA',
        country: 'US',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('user_details', null, {});
    await queryInterface.bulkDelete('users', null, {});
  },
};

