const express = require('express')

const {register, login, update, deletes, getData} = require('../controls/authControls');

const router= express.Router()

router.post('/register', register)
router.post('/login', login)
router.put('/update/:id', update)
router.delete('/delete/:id', deletes)
router.get('/getData', getData)
module.exports = router;