import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const searchdataparapharmacieresultsModel = sequelize.define("searchdataparapharmacieresults",{
    idSearchDataCompanyResults:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey: true,
    },
    searchDataId:{
        type:DataTypes.INTEGER
    },
    parapharmacieId:{
        type:DataTypes.INTEGER
    }
})