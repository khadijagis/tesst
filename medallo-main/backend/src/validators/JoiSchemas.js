import Joi from "joi";

/**
 * @HELPER
 * @type object
 * @desc schema that defines custom Error Messages
 *
 **/

const customErrorMessages = {
  "string.base": "The field must be a valid string.",
  "string.pattern.base": "Password cannot contain spaces",
  "string.min": "The field must be at least {#limit} characters long.",
  "string.max": "The field must not exceed {#limit} characters.",
  "string.email": "The email address is not valid.",
  "string.email": "The email address is not valid.",
  "any.required": "The {#label} field is required.",
  "string.empty": "the {#label} Field cannot be empty",
  "number.base": "The {#label} field must be a valid id.",
};

/**
 * @HELPER
 * @type object
 * @desc schemas for validating the request body when creating and updating
 *
 **/

const adminSchema = Joi.object({});
const analyticSchema = Joi.object({});
const doctoraddressvalueSchema = Joi.object({});
const doctorcontactSchema = Joi.object({});
const doctorSchema = Joi.object({
  name: Joi.string().required().messages(customErrorMessages),
  createdDate: Joi.date().required().messages(customErrorMessages),
  websiteUrl: Joi.string().required().messages(customErrorMessages),
  phoneNumber: Joi.string().required().messages(customErrorMessages),
  mail: Joi.string().required().messages(customErrorMessages),
  showing: Joi.string().required().messages(customErrorMessages),
  firstName: Joi.string().required().messages(customErrorMessages),
  mapsurl: Joi.string().required().messages(customErrorMessages),
});
const doctorscheduleSchema = Joi.object({});
const doctorspecialitieSchema = Joi.object({});
const mapSchema = Joi.object({});
const parapharmacieaddressvalueSchema = Joi.object({});
const parapharmacieSchema = Joi.object({
  ownerName: Joi.string().required().messages(customErrorMessages),
  name: Joi.string().required().messages(customErrorMessages),
  websiteUrl: Joi.string().required().messages(customErrorMessages),
  mail: Joi.string().required().messages(customErrorMessages),
  createdDate: Joi.date().required().messages(customErrorMessages),
  ownerPhoneNumber: Joi.string().required().messages(customErrorMessages),
  address: Joi.string().required().messages(customErrorMessages),
  city: Joi.string().required().messages(customErrorMessages),
  showing: Joi.string().required().messages(customErrorMessages),
});
const parapharmaciescheduleSchema = Joi.object({});
const pharmacieSchema = Joi.object({});
const pharmaciescheduleSchema = Joi.object({});
const searchdatadoctorsresultSchema = Joi.object({});
const searchdataparapharmacieresultSchema = Joi.object({});
const searchdatapharmacieresultSchema = Joi.object({});
const searchSchema = Joi.object({});
const visitorSchema = Joi.object({});

/**
 * @HELPER
 * @type function
 * @params schema , req.body object
 * @desc function validate sheama either return message or null , takes two parameter schema and req.body object
 *
 **/

const validator = (schema, data) => {
  const { error } = schema.validate(data);
  if (error) {
    const errors = error.details.map((detail) => detail.message);
    throw new Error(errors);
  }
};

export {
  adminSchema,
  analyticSchema,
  doctoraddressvalueSchema,
  doctorcontactSchema,
  doctorscheduleSchema,
  doctorspecialitieSchema,
  doctorSchema,
  mapSchema,
  parapharmacieSchema,
  parapharmacieaddressvalueSchema,
  parapharmaciescheduleSchema,
  pharmacieSchema,
  pharmaciescheduleSchema,
  searchdatadoctorsresultSchema,
  searchdataparapharmacieresultSchema,
  searchdatapharmacieresultSchema,
  searchSchema,
  visitorSchema,
  validator,
};
