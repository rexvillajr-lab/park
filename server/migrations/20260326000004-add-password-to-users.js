"use strict";

const { hashPassword } = require("../utils/password");

module.exports = {
  async up(queryInterface, Sequelize) {
    const tableDefinition = await queryInterface.describeTable("Users");

    if (!tableDefinition.password) {
      const defaultPassword = await hashPassword("password123");

      await queryInterface.addColumn("Users", "password", {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: defaultPassword,
      });
    }
  },

  async down(queryInterface) {
    const tableDefinition = await queryInterface.describeTable("Users");

    if (tableDefinition.password) {
      await queryInterface.removeColumn("Users", "password");
    }
  },
};
