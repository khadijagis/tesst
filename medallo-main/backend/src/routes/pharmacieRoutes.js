import { Router } from "express";
import { createPharmacie,getPharmacies,getOnePharmacie,updatePharmacie,deleteOnePharmacie } from "../controller/pharmacieController";

const router = Router();

/**
 * @POST
 * @desc // create new Pharmacie
 * @access private
 */

router.post('/',createPharmacie);

/**
 * @GET
 * @desc // get all Pharmacies
 * @access private
 */

router.get('/',getPharmacies);

/**
 * @GET
 * @desc // Get One Pharmacie
 * @access private
 */

router.get('/:id',getOnePharmacie);

/**
 * @PATCH
 * @desc // update One Pharmacie
 * @access private
 */

router.patch('/:id',updatePharmacie);

/**
 * @DELETE
 * @desc // Delete One Pharmacie
 * @access private
 */

router.delete('/:id',deleteOnePharmacie);

module.exports = router;
