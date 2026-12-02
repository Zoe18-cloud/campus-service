const express = require('express')
const router = express.Router()
const userCtrl = require('../controllers/userController')
const auth = require('../middleware/auth') // 引入鉴权中间件

router.get('/list', userCtrl.getUserList)
router.post('/register', userCtrl.register)
router.post('/login', userCtrl.login)
// 这个接口要加auth，必须带token才能访问
router.get('/info', auth, userCtrl.getCurrentUser)

module.exports = router
