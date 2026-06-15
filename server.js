const express = require("express");
const bcrypt = require("bcrypt");
const fs = require("fs");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.send(`
        <h2>Secure Login System</h2>
        <a href="/register">Register</a><br><br>
        <a href="/login">Login</a>
    `);
});

app.get("/register", (req, res) => {
    res.send(`
        <h2>User Registration</h2>

        <form method="POST" action="/register">
            Username:
            <input type="text" name="username" required><br><br>

            Password:
            <input type="password" name="password" required><br><br>

            <button type="submit">Register</button>
        </form>
    `);
});

app.post("/register", async (req, res) => {
    const { username, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    let users = JSON.parse(fs.readFileSync("users.json"));

    users.push({
        username,
        password: hashedPassword
    });

    fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

    res.send("User Registered Successfully!");
});

app.get("/login", (req, res) => {
    res.send(`
        <h2>User Login</h2>

        <form method="POST" action="/login">
            Username:
            <input type="text" name="username" required><br><br>

            Password:
            <input type="password" name="password" required><br><br>

            <button type="submit">Login</button>
        </form>
    `);
});

app.post("/login", async (req, res) => {
    const { username, password } = req.body;

    let users = JSON.parse(fs.readFileSync("users.json"));

    const user = users.find(u => u.username === username);

    if (!user) {
        return res.send("User not found");
    }

    const match = await bcrypt.compare(password, user.password);

    if (match) {
        res.send(`Welcome ${username} ✅`);
    } else {
        res.send("Invalid Password");
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});