import express from 'express'
import {adminGetAll ,adminPostAll , updateAdminAll , deleteUser } from '../controller/adminController.js'

import isAuth from '../middleware/isAuthenicated.js'
const router =  express.Router()

router.route('/:id').get(adminGetAll).post(adminPostAll)
router.route('/dash/:id').put(updateAdminAll).delete(deleteUser)

export default router
