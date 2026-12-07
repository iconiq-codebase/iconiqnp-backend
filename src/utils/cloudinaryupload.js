import cloudinary from "../config/cloudinary/cloudinary.js";

export function uploadBuffer(buffer,folder,options = {}){
    return new Promise((resolve,reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {asset_folder:folder, public_id_prefix: folder, ...options},
            (error,uploaded) => (error ? reject(error) : resolve(uploaded))
        )
        stream.end(buffer)
    })
}