import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const doctoraddressvalueModel = sequelize.define("doctoraddressvalue",{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey: true,
    },
    lat:{
        type:DataTypes.DOUBLE
    },
    lon:{
        type:DataTypes.DOUBLE
    },
    doctor_id: {
        type: DataTypes.INTEGER,
        references:{
            model:'doctordata',key:'idDoctorData'
        },
        onDelete: 'CASCADE',
    }
})