import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const doctorscheduleModel = sequelize.define("doctorschedule",{
    idDoctorSchedule:{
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
    doctorContactId:{
        type: DataTypes.INTEGER,
        references:{
            model:'doctorcontacts',key:'idDoctorContact'
        },
        onDelete: 'CASCADE',
    }
})