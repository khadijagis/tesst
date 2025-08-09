import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const parapharmaciescheduleModel = sequelize.define("parapharmacieschedule",{
    idSchedule:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey: true,
    },
    day:{
        type:DataTypes.STRING
    },
    openMorning:{
        type:DataTypes.STRING
    },
    shutMorning:{
        type:DataTypes.STRING
    },
    openAfternoon:{
        type:DataTypes.STRING
    },
    shutAfternoon:{
        type:DataTypes.STRING
    },
    paraPharmacieDataId:{
        type:DataTypes.INTEGER
    }
})