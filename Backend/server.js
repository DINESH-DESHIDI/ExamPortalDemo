const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");
const authRoutes = require("./src/routes/authRoutes");
const questionRoutes = require("./src/routes/questionRoutes");


dotenv.config();

connectDB();

const app = express();

app.use(express.json());

app.use(
    "/api/auth",
    require("./src/routes/authRoutes")
);
app.use(
    "/api/users",
    require("./src/routes/UserRoutes")
);
app.use(
    "/api/questions",
    questionRoutes
);
app.use(
    "/api/exams",
    require("./src/routes/examRoutes")
);
app.use(
    "/api/attempts",
    require(
        "./src/routes/attemptRoutes"
    )
);
app.use(
    "/api/code",
    require("./src/routes/codeRoutes")
);

app.get("/", (req, res) => {
    res.send("API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});