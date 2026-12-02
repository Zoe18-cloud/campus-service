const express = require('express')
const router = express.Router()
const userCtrl = require('../controllers/userController')

router.get('/list', userCtrl.getUserList)
router.post('/register', userCtrl.register)

module.exports = router
