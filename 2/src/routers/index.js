import express from 'express'
import user from './user.router.js'

const router = express.Router()
router.use(user)

export default router