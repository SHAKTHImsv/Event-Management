const LoginController=require('../controllers/LoginController')
const express=require('express')
const router=express.Router();

router.route('/login').post(LoginController.Login)

module.exports=router;