import { adminModel } from "../model";
import bcrypt from "bcrypt";

async function createAdmin() {
  const salt = bcrypt.genSaltSync(10);
  const pass = "12345678";
  const admin = {
    name: "Ismail Houssni",
    email: "houssniismail6@gmail.com",
    password: bcrypt.hashSync(pass, salt),
  };

  adminModel.create(admin);
}

createAdmin();
