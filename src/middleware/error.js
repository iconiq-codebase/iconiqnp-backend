export function notFound(req,res){
    res.status(404).json(
        {message:"Route not found"}
    )
}

export function errorHandler(err,req,res,next){
    if(err.name === "MulterError"){
        const message = err.code === "LIMIT_FILE_SIZE" ? "File is too large" : err.message;
        return res.status(400).json({message})
    }


    const status = err.status || 500;
    if(status >= 500) console.error(err);
    res.status(status).json({
        message:status >= 500 ? "Server error" : err.message,
    })
}