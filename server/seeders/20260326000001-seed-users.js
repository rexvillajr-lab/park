"use strict";
const { v4: uuidv4 } = require("uuid");
const { hashPassword } = require("../utils/password");

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const users = [
      {
        id: uuidv4(),
        first_name: "System",
        last_name: "Admin",
        phone_number: "09170000001",
        user_type_id: 1,
        email: "admin@park.local",
        password: await hashPassword("admin123"),
        is_verified: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: uuidv4(),
        first_name: "Paula",
        last_name: "Provider",
        phone_number: "09170000002",
        user_type_id: 2,
        email: "provider@park.local",
        password: await hashPassword("provider123"),
        is_verified: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: uuidv4(),
        first_name: "Nina",
        last_name: "User",
        phone_number: "09170000003",
        user_type_id: 3,
        email: "user@park.local",
        password: await hashPassword("user123"),
        is_verified: false,
        createdAt: now,
        updatedAt: now,
      },
    ];

    await queryInterface.bulkInsert("Users", users);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("Users", {
      email: ["admin@park.local", "provider@park.local", "user@park.local"],
    });
  },
};
