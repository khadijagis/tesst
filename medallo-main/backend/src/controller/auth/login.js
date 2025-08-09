// import { generateJwt } from "../../utils/generateToken.js";
// import { validator, LoginSchema } from "../../validators/JoiSchemas.js";
import{ adminModel} from "../../model"
import bcrypt from "bcrypt";
import { generateJwt } from "../../utils/generateToken";
/**
 * @desc logout the user
 * @route post /user
 * @access public
 */

const Auth = async (req, res) => {
  // res.send(req.body);
  const { email, password } = req.body;
  console.log(email);
  const admin = await adminModel.findOne({ where: { email: email } });
  if (!admin) throw new Error("User Not Found");
  const comparePwd = await bcrypt.compare(password, admin.password);
  if (admin && comparePwd) {
    admin.token = generateJwt(res, admin.id);
    res.status(200).json({ token: admin.token });
  } else {
    res.status(401);
    throw new Error("Invalid email or password ");
  }
};

/**
 * @desc logout the user
 * @route post /user
 * @access public
 */

const logoutUser = async (req, res) => {
  res.status(200).json({ message: "Logged out" });
};

export { Auth, logoutUser };
