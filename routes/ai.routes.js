import express from 'express'
import { Router } from 'express'
import { auth } from '../middlewares/auth.middleware.js';
import { articleGenerator } from '../controllers/ai.controller.js';
const router=express.Router();
router.post('/generate-article',auth,articleGenerator)
export default router;