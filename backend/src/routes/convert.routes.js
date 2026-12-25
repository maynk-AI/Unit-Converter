import express from "express"

import {convertUnits} from "../controllers/convert.controllers.js"

const router = express.Router()

router.post("/",convertUnits)

export default router

