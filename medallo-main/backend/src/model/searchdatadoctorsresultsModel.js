import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const searchdatadoctorsresultsModel = sequelize.define("searchdatadoctorsresults",{
    idSearchDataCompanyResults:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey: true,
    },
    searchDataId:{
        type:DataTypes.INTEGER
    },
    doctorId:{
        type:DataTypes.INTEGER
    }
})