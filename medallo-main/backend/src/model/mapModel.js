import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const mapModel = sequelize.define("map",{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey: true,
    },
    latitude:{
        type:DataTypes.DOUBLE
    },
    longitude:{
        type:DataTypes.DOUBLE
    }
})