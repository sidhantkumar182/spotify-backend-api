require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/db/db");

connectDB();

// Root route
app.get("/", (req, res) => {
    res.json({
        message: "Spotify Backend API is running successfully 🎵"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
