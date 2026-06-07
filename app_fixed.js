const express    = require("express")
const app        = express()
const { execFile } = require("child_process")
require("dotenv").config()

const API_KEY = process.env.API_KEY
const DB_PASS = process.env.DB_PASS

app.get("/safe", (req, res) => {
    res.json({ message: "eval olib tashlandi" })
})

const ALLOWED = ["ls", "pwd", "date"]
app.get("/cmd", (req, res) => {
    const cmd = req.query.q
    if (!ALLOWED.includes(cmd)) return res.status(400).send("Ruxsat yo'q")
    execFile(cmd, [], (err, out) => res.send(out))
})

app.listen(process.env.PORT || 3000)

