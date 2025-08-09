import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const doctorcontactModel = sequelize.define("doctorcontact",{
    idDoctorContact:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey: true,
    },
    address:{
        type:DataTypes.STRING
    },
    type:{
        type:DataTypes.STRING
    },
    city:{
        type:DataTypes.STRING
    },
    municipality:{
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