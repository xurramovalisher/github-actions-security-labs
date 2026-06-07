const express = require("express")
require("dotenv").config()

const app    = express()
const PORT   = process.env.PORT || 3000
const APIURL = process.env.BACKEND_URL || "http://localhost:5000"

app.use(express.json())

app.get("/", (req, res) => {
    res.json({ service: "frontend", api: APIURL })
})

app.listen(PORT, () => console.log(`Server: ${PORT}`))
