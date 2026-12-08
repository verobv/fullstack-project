const { Model, DataTypes } = require('sequelize')

const { sequelize } = require('../utils/db')

class Paper extends Model {}

Paper.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  author: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  abstract: {
    type: DataTypes.TEXT
  },
  doi: {
    type: DataTypes.TEXT,
    allowNull: true,
    unique: true
  },
  publicationYear: {
    type: DataTypes.INTEGER
  },
  url: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  readingStatus: {
    type: DataTypes.TEXT,
    allowNull: false,
    validate: { isIn: [['to-read', 'reading', 'read']] }
  },
  relevance: {
    type: DataTypes.TEXT,
    validate: { isIn: [['low', 'medium', 'high']] }
  }
}, {
  sequelize,
  underscored: true,
  modelName: 'paper'
})

module.exports = Paper