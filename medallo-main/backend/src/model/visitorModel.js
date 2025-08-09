import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const visitorModel = sequelize.define("visitor",{
    idVisitor:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey: true,
    }
})