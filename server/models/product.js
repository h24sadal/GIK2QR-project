

'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Product extends Model {
    static associate(models) {
      this.hasMany(models.Review, { foreignKey: 'productId' });
      this.hasMany(models.CartItem, { foreignKey: 'productId' });
    }
  }

  Product.init(
    {
      name: { type: DataTypes.STRING, allowNull: false },
      description: { type: DataTypes.TEXT, allowNull: false },
      price: { type: DataTypes.FLOAT, allowNull: false },
      imageUrl: { type: DataTypes.STRING },
      category: { type: DataTypes.STRING, allowNull: false }
    },
    { sequelize, modelName: 'Product' }
  );

  return Product;
};