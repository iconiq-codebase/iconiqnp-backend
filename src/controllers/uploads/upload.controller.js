import { FOLDERS } from "../../config/cloudinary/cloudinaryfolders.js";
import { uploadBuffer } from "../../utils/cloudinaryupload.js";

const imageTypes = ["team_members","projects", "blogs", "reviews", "partners", "popups"]

export async function uploadImage(req,res,next){
    if(!req.file){
        return res.status(400).json({message:"No image uploaded"})
    }

    const type = req.body?.type;

    if(!imageTypes.includes(type)){
        return res.status(400).json({message:`type must be one of :${imageTypes.join(", ")}`})
    }

    try{
        const result = await uploadBuffer(req.file.buffer, FOLDERS[type],{
            resource_type:"image",
            transformation:[{width:1600, height:1600, crop:"limit"}],
        })
        res.status(201).json({
            image_url:result.secure_url,
            image_public_id: result.public_id,
        })
    }catch(error){
        next(error)
    }
}