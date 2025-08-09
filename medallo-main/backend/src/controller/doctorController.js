import {
  doctorModel,
  doctoraddressvalueModel,
  doctorcontactModel,
  doctorscheduleModel,
  doctorspecialitiesModel,
} from "../model";
import { doctorSchema, validator } from "../validators/JoiSchemas";

/**
 * @desc Create a doctor
 * @route POST /doctor
 * @access private
 */

const createDoctor = async (req, res) => {
  validator(doctorSchema, req.body);
  let {
    name,
    createdDate,
    websiteUrl,
    phoneNumber,
    mail,
    showing,
    firstName,
    mapsurl,
  } = req.body;
  try {
    const doctorData = await doctorModel.create({
      name,
      createdDate,
      websiteUrl,
      phoneNumber,
      mail,
      showing,
      firstName,
      mapsurl,
    });
    if (doctorData) {
      res.send(doctorData);
    }
  } catch (err) {
    throw new Error(err);
  }
};

/**
 * @desc Get all doctors
 * @route GET /doctor
 * @access public
 */

const getDoctors = async (req, res) => {
  try {
    const doctors = await doctorModel.findAll({
      include: [
        { model: doctoraddressvalueModel },
        { model: doctorspecialitiesModel },
        {
          model: doctorcontactModel,
          include: [{ model: doctorscheduleModel }],
        },
      ],
    });
    res.send(doctors);
  } catch (err) {
    throw new Error(err);
  }
};

/**
 * @desc Get one doctor
 * @route GET /doctor/id
 * @access public
 */

const getOneDoctor = async (req, res) => {
  const { id } = req.params;
  try {
    const doctors = await doctorModel.findByPk(id);
    res.send(doctors);
  } catch (err) {
    throw new Error(err);
  }
};

/**
 * @desc Update one doctor
 * @route PATCH /doctor/id
 * @access private
 */

const updateDoctor = async (req, res) => {
  
  validator(doctorSchema, req.body);
  const { id } = req.params;
  try {
    const doctor = await doctorModel.findByPk(id);
    let {
      name,
      createdDate,
      websiteUrl,
      phoneNumber,
      mail,
      showing,
      firstName,
      mapsurl,
    } = req.body;
    doctor.set({
      name: name,
      createdDate: createdDate,
      websiteUrl: websiteUrl,
      phoneNumber: phoneNumber,
      mail: mail,
      showing: showing,
      firstName: firstName,
      mapsurl: mapsurl,
    });
    const result = await doctor.save();
  } catch (err) {
    throw new Error(err);
  }
};

/**
 * @desc Delete one doctor
 * @route DELETE /doctor/id
 * @access private
 */

const deleteOneDoctor = async (req, res) => {
  const { id } = req.params;
  try {
    const doctorData = await doctorModel.findByPk(id);
    const result = await doctorData.destroy();
    if (result) {
      res.status(200).send(result);
    }
  } catch (err) {
    res.status(500).send(result);
  }
};

export {
  createDoctor,
  getDoctors,
  getOneDoctor,
  updateDoctor,
  deleteOneDoctor,
};
