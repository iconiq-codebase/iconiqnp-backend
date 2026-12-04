export function parseId(req,res){
    const id = Number(req.params.id);

    if(!Number.isInteger(id) || id<1){
        res.status(400).json({message:"Invalid id"});
        return null
    }
    return id
}