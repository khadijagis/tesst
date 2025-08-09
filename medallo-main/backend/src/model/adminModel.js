import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export const adminModel = sequelize.define("admins", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
  },
  email: {
    type: DataTypes.STRING,
  },
  password: {
    type: DataTypes.STRING,
  },
});

// adminModel.beforeCreate(async (user, options) => {
//   const emailCheckQuery = {where: {email: user.email}};
//   const userExistes = await UserModel.findOne(emailCheckQuery);

//   if (userExistes) {
//       throw new Error("user already existes");
//   } else {

//   }
// });