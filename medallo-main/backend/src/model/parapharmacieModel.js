import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const parapharmacieModel = sequelize.define("parapharmaciedata",{
    idParaPharmacieData:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey: true,
    },
    ownerName:{
        type:DataTypes.STRING
    },
    name:{
        type:DataTypes.STRING
    },
    websiteUrl:{
        type:DataTypes.STRING
    },
    mail:{
        type:DataTypes.STRING
    },
    createdDate:{
        type:DataTypes.DATE
    },
    ownerPhoneNumber:{
        type:DataTypes.STRING
    },
    address:{
        type:DataTypes.STRING
    },
    city:{
        type:DataTypes.STRING
    },
    showing:{
        type:DataTypes.STRING
    }
})