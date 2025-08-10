import express from "express"
import { users } from "../server.js"

const router = express.Router()

router.post("/", (req, res) => {
    const { username, email , password } = req.body
    if(!username || !email || !password){
        return res.status(404).send("All fields are required");
    }

    users[username] = {email, password}
    res.send(`Signup successful for ${username}`);
})

export default router;