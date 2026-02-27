import express from 'express';

import { login, refresh } from '../controller/auth.controller.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.post('/login',login);
router.post('/refresh',refresh);


router.get('/profile',auth,(req,res) => {
    res.json({
        message:"profile data",
        user:req.user,
    })
})

export default router;