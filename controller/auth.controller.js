import jwt from 'jsonwebtoken';

import { ACCESS_SECRET, REFRESH_SECRET } from '../jwt.js';

const user = {
    id:1,
    email:"user@test.com",
    role:"user"
}

export const login = (req,res) => {
    // all valid credentials

    const accessToken = jwt.sign(
        {id:user.id, role:user.role},
        ACCESS_SECRET,
        {expiresIn:"1m"}
    );

    const refreshToken = jwt.sign(
        {id:user.id},
        REFRESH_SECRET,
        {expiresIn:"2m"}
    );

    res.cookie("refreshToken",refreshToken, {
        httpOnly:true,
    });

    res.json({
        accessToken:accessToken,
        refreshToken:refreshToken
    });

}

export const refresh = (req,res) => {
    const refreshToken =  req.cookies.refreshToken;

    if(!refreshToken){
        return res.status(401).json({
            message:"no refresh token"
        })
    }

    try{

        const decode = jwt.verify(refreshToken,REFRESH_SECRET);

        const newAccessToken = jwt.sign(
            {id:decode.id},
            ACCESS_SECRET,
            {expiresIn:"1m"}
        );

        res.json({accessToken:newAccessToken});
        
    }catch(error){
        return res.status(401).json({
            message:"refresh token expired"
        })
    }
}