const authorize = (...role) => {
    return(req, res, next) => {
        console.log("user", req.user)
        try{
            if (!req.user) {
                return res.status(403).json({message: "Unauthenticated"})
            }
            if   (!role.includes(req.user.role)) {
                return res.status(403).json({message: "Access denied"})
            }
        }catch(error){
            console.log(error);
            res.status(500).json({message: "Something went wrong"})
            
        };
        next()
    }
}

export {authorize}