import { parapharmacieModel } from "../model";
import { parapharmacieSchema, validator } from "../validators/JoiSchemas";

/**
 * @desc Create a parapharmacie
 * @route POST /parapharmacie
 * @access private
 */

const createParapharmacie = async (req, res) => {
  console.log(req.body);
  validator(parapharmacieSchema, req.body);
  const {
    ownerName,
    name,
    websiteUrl,
    mail,
    createdDate,
    ownerPhoneNumber,
    address,
    city,
    showing,
  } = req.body;
  try {
    const parapharmacie = await parapharmacieModel.create({
      ownerName,
      name,
      websiteUrl,
      mail,
      createdDate,
      ownerPhoneNumber,
      address,
      city,
      showing,
    });
    if (parapharmacie) {
     return res.status(200).send(parapharmacie);
    }
   return res.status(500).send(parapharmacie);
  } catch (error) {
    throw new Error(error);
  }
};

/**
 * @desc get all parapharmacies
 * @route GET /parapharmacie
 * @access public
 */

const getParapharmacies = async (req, res) => {
  try {
    const parapharmacies = await parapharmacieModel.findAll();
    if (parapharmacies) {
      return res.status(200).send(parapharmacies);
    }
    return res.status(500).send("not found");
  } catch (error) {
    throw new Error(error);
  }
};

/**
 * @desc get one parapharmacie
 * @route GET /parapharmacie/id
 * @access public
 */

const getOneParapharmacie = (req, res) => {
  const { id } = req.params;
  try {
    const parapharmacie = parapharmacieModel.findByPk(id);
    if (parapharmacie) {
      return res.status(200).send(parapharmacie);
    }
    return res.status(500).send("not found");
  } catch (error) {
    throw new Error(error);
  }
};

/**
 * @desc Update one parapharmacie
 * @route PATCH /parapharmacie/id
 * @access private
 */

const updateParapharmacie = async (req, res) => {
  const { id } = req.params;
  try {
    const parapharmacie = await parapharmacieModel.findByPk(id);
    if (!parapharmacie) {
      return res.status(500).send("Parapharmacie not found");
    }

    const {
      idParaPharmacieData,
      ownerName,
      name,
      websiteUrl,
      mail,
      createdDate,
      ownerPhoneNumber,
      address,
      city,
      showing,
    } = req.body;
    parapharmacie.set({
      idParaPharmacieData,
      ownerName,
      name,
      websiteUrl,
      mail,
      createdDate,
      ownerPhoneNumber,
      address,
      city,
      showing,
    });

    const result = await parapharmacie.save();
    return res.status(200).send(result);
  } catch (error) {
    console.error("Error updating parapharmacie:", error);
    return res.status(500).send("Internal Server Error");
  }
};

/**
 * @desc Delete one parapharmacie
 * @route DELETE /parapharmacie/id
 * @access private
 */

const deleteOneParapharmacie = async (req, res) => {
  const { id } = req.params;
  try {
    const parapharmacie = await parapharmacieModel.findByPk(id);
    if (!parapharmacie) {
      throw new Error("not found parapharmacie ");
    }
    const result = await parapharmacie.destroy();
    if (result) {
      res.status(200).send(result);
    }
    throw new Error("parapharmacie not deleted ");
  } catch (error) {
    throw new Error(error);
  }
};

export {
  createParapharmacie,
  getParapharmacies,
  getOneParapharmacie,
  updateParapharmacie,
  deleteOneParapharmacie,
};
