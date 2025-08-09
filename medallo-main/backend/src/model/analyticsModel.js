import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const analyticsModel = sequelize.define("analyticsModel",{
    idAnalytics:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey: true,
    },
    profileViews:{
        type:DataTypes.INTEGER
    },
    clickOnMapButton:{
        type:DataTypes.INTEGER
    },
    clickOnMapButton:{
        type:DataTypes.INTEGER
    }
})