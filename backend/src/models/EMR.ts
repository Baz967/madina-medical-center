import { Model, DataTypes } from "sequelize";
import sequelize from "../db";

export class EMR extends Model {}
EMR.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  patientId: { type: DataTypes.INTEGER, allowNull: false },
  encounterDate: { type: DataTypes.DATE, allowNull: false },
  notes: { type: DataTypes.TEXT, allowNull: false },
  signedOff: { type: DataTypes.BOOLEAN, defaultValue: false },
  signedBy: { type: DataTypes.INTEGER },
  version: { type: DataTypes.INTEGER, defaultValue: 1 },
  editHistory: { type: DataTypes.JSONB }, // stores array of changes
}, { sequelize, modelName: "emr" });