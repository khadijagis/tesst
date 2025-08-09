import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const searchdatapharmacieresultsModel = sequelize.define("searchdatapharmacieresults",{
    idSearchDataCompanyResults:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey: true,
    },
    searchDataId:{
        type:DataTypes.INTEGER
    },
    pharmacieId :{
        type:DataTypes.INTEGER
    }
})