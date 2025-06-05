import jwt from "jsonwebtoken";


//user authentication middleware
const authUser = async (req, res, next) => {
    try {

        const {token} = req.headers

        if(!token){
            return res.json({success: false, message: "Not Authorized Login Again"})
        }
        
        const token_decode = jwt.verify(token, process.env.JWT_SECRET)

        // req.body.userId = token_decode.id // not working
        // req.body = { id: token_decode.id } // this only show id
        req.body = { ...req.body, id: token_decode.id };

        next()
        
    } catch (error) {
                
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

export default authUser