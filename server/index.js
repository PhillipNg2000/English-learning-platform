require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const authMiddleware = require(
    "./middleware/authMiddleware"
);
const authRoutes = require(
    "./routes/authRoutes"
);
const courseRoutes = require(
    "./routes/courseRoutes"
);
const errorMiddleware = require(
    "./middleware/errorMiddleware"
);
const enrollRoutes =
    require(
        "./routes/enrollRoutes"
    );
const vocabRoutes = require("./routes/vocabRoutes");
const resourceRoutes = require("./routes/resourceRoutes");
const liveClassRoutes = require("./routes/liveClassRoutes");
const aiRoutes = require("./routes/aiRoutes");
const app = express();

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
    })
    .catch((err) => {
        console.log(err);
    });

app.use(cors());
app.use(express.json());

app.use(
    "/uploads",
    express.static(
        "uploads"
    )
);

app.get("/", (req, res) => {
    res.send("Backend is running");
});

app.get("/api/users", (req, res) => {
    res.json([{
            id: 1,
            name: "Phuc",
            email: "phuc@gmail.com",
        },
        {
            id: 2,
            name: "John",
            email: "john@gmail.com",
        },
    ]);
});



app.use("/api", courseRoutes);
app.use("/api", authRoutes);
app.use("/api", enrollRoutes);
app.use("/api", vocabRoutes);
app.use("/api", resourceRoutes);
app.use("/api", liveClassRoutes);
app.use("/api", aiRoutes);
const PORT = 5000;
app.use(errorMiddleware);
app.listen(PORT, () => {
    console.log(
        `Server running on port ${PORT}`
    );
});