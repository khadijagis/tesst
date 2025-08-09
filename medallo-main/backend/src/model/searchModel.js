import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const searchModel = sequelize.define("searchdata",{
    idSearchData:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey: true,
    },
    localisation:{
        type:DataTypes.STRING
    },
    timeOfSearch:{
        type:DataTypes.DATE
    },
    visitorId:{
        type:DataTypes.INTEGER
    }
})