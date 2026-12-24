import express from 'express';

const app = express();
app.disable("x-powered-by");

const PORT = 5000;

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        message: 'Server is running'
    });
});

app.get("/api/user", (req, res) => {
    const user = {
        id: 1,
        name: "Demo User",
        role: "Developer"
    };

    res.status(200).json(user)
});

app.post("/api/login", (req, res) => {

    const clientName = req.get("X-Client-Name");
    console.log("Client Name:", clientName);

    res.set("X-Project-Name", "HTTP Fundamentals");

    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required"
        });
    }

    if (username === "demo" && password === "demo123") {
        return res.status(200).json({
            message: "Login successful"
        });
    }

    return res.status(401).json({
        message: "Invalid credentials"
    });
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});