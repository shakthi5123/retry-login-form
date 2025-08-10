import express from "express"
import loginRouter from "./routes/login.js"
import signupRouter from "./routes/signup.js"

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}))

export let users = {}

app.use("/login", loginRouter)
app.use("/signup", signupRouter)

// Start Server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});



