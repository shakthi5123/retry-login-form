import express from "express"
import { users } from "../server.js";
import { dirname, join } from "path"
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url))
const router = express.Router()

router.get("/", (req, res) => {
    res.sendFile(join(__dirname, "../views/login.html"))
})

router.post("/", (req, res) => {
    const { username, password } = req.body;
     if (users[username] && users[username].password === password) {
        res.send(`<h1>Welcome, ${username}!</h1>`);
    } else {
        res.send("Invalid credentials");
    }
})

export default router;