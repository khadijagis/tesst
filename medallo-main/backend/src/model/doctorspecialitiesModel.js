import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const doctorspecialitiesModel = sequelize.define("doctorspecialities",{
    idDoctorSpecialities:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey: true,
    },
    specialtyTitle:{
        type:DataTypes.STRING
    },
    doctorId:{
        type: DataTypes.INTEGER,
        references:{
            model:'doctordata',key:'idDoctorData'
        },
        onDelete: 'CASCADE',
    }
})