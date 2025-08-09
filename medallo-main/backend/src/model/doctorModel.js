import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const doctorModel = sequelize.define("doctordata",{
    idDoctorData:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey: true,
    },
    name:{
        type:DataTypes.STRING
    },
    createdDate:{
        type:DataTypes.DATE
    },
    websiteUrl:{
        type:DataTypes.STRING
    },
    phoneNumber:{
        type:DataTypes.STRING
    },
    mail:{
        type:DataTypes.STRING
    },
    showing:{
        type:DataTypes.STRING
    },
    firstName:{
        type:DataTypes.STRING
    },
    mapsurl:{
        type:DataTypes.STRING
    }
})