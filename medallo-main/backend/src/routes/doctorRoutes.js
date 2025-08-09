import { Router } from "express";
import { createDoctor ,getDoctors,getOneDoctor,updateDoctor,deleteOneDoctor} from "../controller/doctorController";

const router = Router();

/**
 * @POST
 * @desc // Create New Doctor
 * @access private
 */

router.post('/',createDoctor);

/**
 * @GET
 * @desc // Get Doctors
 * @access private
 */

router.get('/',getDoctors);

/**
 * @GET
 * @desc // Get One Doctor
 * @access private
 */

router.get('/:id',getOneDoctor);

/**
 * @PATCH
 * @desc // Update One Doctor
 * @access private
 */

router.patch('/:id',updateDoctor);

/**
 * @PATCH
 * @desc // Delete One Doctor
 * @access private
 */

router.delete('/:id',deleteOneDoctor);


export default router;;

