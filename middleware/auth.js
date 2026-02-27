import jwt from 'jsonwebtoken'

import { ACCESS_SECRET } from '../jwt.js'


export const auth = (req,res,next) => {
    const authHeader = req.headers.authorization;

    console.log(authHeader);

    if(!authHeader){
        return res.status(401).json({
            message:"no access token"
        })
    }

    const token = authHeader.split(" ")[1];

    try{
        const decode = jwt.verify(token,ACCESS_SECRET);
        req.user = decode;
        next();

    }catch(error){
       return res.status(401).json({
            message:"Access token expired"
        })
    }
}