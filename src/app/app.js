const express = require("express");
const memberRoutes = require("../Routes/memberRoutes");
const bookRoutes = require("../Routes/bookRoutes");
const borrowRoutes = require("../Routes/borrowRoutes");

const app = express();

app.use(express.json());
app.use("/api", memberRoutes);
app.use("/api", bookRoutes);
app.use("/api", borrowRoutes);

module.exports = app;
