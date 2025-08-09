import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const parapharmacieaddressvalueModel = sequelize.define("parapharmacieaddressvalue",{
    IDBFactory:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey: true,
    },
    lat:{
        type:DataTypes.DOUBLE
    },
    lon:{
        type:DataTypes.DOUBLE
    }
})