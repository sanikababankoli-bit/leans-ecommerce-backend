'use strict';

import { DataTypes } from 'sequelize';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */


// Modify the "image_url" column in the "products" table 
return queryInterface.changeColumn('products','image_url',{
  // cahnge the data type from STRING (limited length) to TExt (for longer image URLs or base64 data)
  type:DataTypes.TEXT,

  // ALLOW NULL values in this column
  allowNull: true,
});

  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */


    // reverts the column type back to STRING if the migration is undone

    return queryInterface.changeColumn('products', 'image_url',{
      type: DataTypes.STRING,
      allowNull:true,
    })
  },
};
