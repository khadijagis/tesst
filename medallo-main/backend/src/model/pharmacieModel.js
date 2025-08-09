import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const pharmacieModel = sequelize.define("pharmaciedata",{
    idPharmacieData:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey: true,
    },
    ownerName:{
        type:DataTypes.STRING
    },
    mail:{
        type:DataTypes.STRING
    },
    websiteUrl:{
        type:DataTypes.STRING
    },
    name:{
        type:DataTypes.STRING
    },
    createdDate:{
        type:DataTypes.DATE
    },
    nextGardeBegining:{
        type:DataTypes.STRING
    },
    nextGardeEnding:{
        type:DataTypes.STRING
    },
    phoneNumber:{
        type:DataTypes.STRING
    },
    address:{
        type:DataTypes.STRING
    },
    city:{
        type:DataTypes.STRING
    },
    ownerPhoneNumber:{
        type:DataTypes.STRING
    },
    showing:{
        type:DataTypes.STRING
    }
})