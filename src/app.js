const express = require("express");
const authRouter = require("./routes/auth.routes");
const problemRouter = require("./routes/problem.routes")
const cookieParser = require("cookie-parser")
const dashboardRouter = require("./routes/dashboard.routes")
const patternRouter = require("./routes/pattern.routes");
const planRouter = require("./routes/plan.routes")

const cors = require("cors");

const app = express();

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

/**
 * post api
 */

app.use("/api/auth",  authRouter);

app.use("/api/problem", problemRouter);

app.use("/api/dashboard", dashboardRouter);

app.use("/api/analytics", patternRouter);

app.use("/api/plan", planRouter);

module.exports = app;
