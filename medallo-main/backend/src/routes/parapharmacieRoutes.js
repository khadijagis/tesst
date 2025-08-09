import { Router } from "express";
import { createParapharmacie,getParapharmacies,getOneParapharmacie,updateParapharmacie,deleteOneParapharmacie } from "../controller/parapharmacieController";

const router = Router();

/**
 * @POST
 * @desc // Create One Parapharmacie
 * @access private
 */

router.post('/',createParapharmacie);

/**
 * @GET
 * @desc // Get One Parapharmacie
 * @access private
 */

router.get('/',getParapharmacies);

/**
 * @GET
 * @desc // Get One Parapharmacie
 * @access private
 */

router.get('/:id',getOneParapharmacie);

/**
 * @PATCH
 * @desc // Update One Parapharmacie
 * @access private
 */

router.patch('/:id',updateParapharmacie);

/**
 * @DELETE
 * @desc // Delete One Parapharmacie
 * @access private
 */

router.delete('/:id',deleteOneParapharmacie);

module.exports = router;