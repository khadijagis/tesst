import {pharmacieModel} from "../model"

/**
 * @desc Create a pharmacie
 * @route POST /pharmacie
 * @access private
 */

const createPharmacie = async (req,res)=>{
    const {ownerName,mail,websiteUrl,name,createdDate,nextGardeBegining,nextGardeEnding,phoneNumber,address,city,ownerPhoneNumber,showing} = req.body;
    try{
        const pharmacie = await pharmacieModel.create({
            ownerName,
            mail,
            websiteUrl,
            name,
            createdDate,
            nextGardeBegining,
            nextGardeEnding,
            phoneNumber,
            address,
            city,
            ownerPhoneNumber,
            showing
        })
        if(!pharmacie){
            return res.status(500).send('pharmacie is not added');
        }
        return res.status(200).send(pharmacie);
    }catch(error){
        throw new Error(error);
    }
}

/**
 * @desc  get all pharmacie
 * @route GET /pharmacies
 * @access public
 */

const getPharmacies = async (req,res)=>{
    try{
        const pharmacies = await pharmacieModel.findAll();
        if(!pharmacies){
            return res.status(500).send('not data found');
        }
        return res.status(200).send(pharmacies)
    }catch(error){
        throw new Error(error);
    }
}

/**
 * @desc get one pharmacie
 * @route GET /pharmacie/id
 * @access public
 */

const getOnePharmacie = async (req,res)=>{
    const {id} = req.params;
    try{
        const pharmacie = await pharmacieModel.findByPk(id);
        if(!pharmacie){
            return res.status(500).send('this pharamacie is not found')
        }
        return res.status(200).send(pharmacie);
    }catch(error){
        throw new Error(error);
    }
}

/**
 * @desc Update one pharmacie
 * @route PATCH /pharmacie/id
 * @access private
 */

const updatePharmacie = async (req,res)=>{
    const {id} = req.params;
    const {ownerName,mail,websiteUrl,name,createdDate,nextGardeBegining,nextGardeEnding,phoneNumber,address,city,ownerPhoneNumber,showing} = req.body;
    try{
        const pharmacie = await pharmacieModel.findByPk(id);
        if(!pharmacie){
            return res.status(500).send('');
        }
        const pharamacieData = pharmacie.set({
            ownerName,
            mail,
            websiteUrl,
            name,
            createdDate,
            nextGardeBegining,
            nextGardeEnding,
            phoneNumber,
            address,
            city,
            ownerPhoneNumber,
            showing 
        });
        const result = await pharamacieData.save();
        if(!result){
            res.status(500).send('pharmacie is not update')
        }
        res.status(200).send(result)
    }catch(error){
        throw new Error(error)
    }
}

/**
 * @desc Delete one pharmacie
 * @route DELETE /pharmacie/id
 * @access private
 */

const deleteOnePharmacie = async (req,res)=>{
    const {id} = req.params;
    try{
        const pharmacie = await pharmacieModel.findByPk(id);
        if(!pharmacie){
            return res.status(500).send('pharmacie is not found')
        }
        const result = await pharmacie.destroy();
        if(!result){
            return res.status(500).send('pharmacie is not deleted') 
        }
        return res.status(200).send(result);
    }catch(error){
        throw new Error(error);
    }
}

export {createPharmacie,getPharmacies,getOnePharmacie,updatePharmacie,deleteOnePharmacie}