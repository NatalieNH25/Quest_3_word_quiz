const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

//Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

//EJS configuration
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

//Quiz routes
const quizRoutes = require("./routes/quiz");
app.use("/quiz", quizRoutes);

//Home page
app.get("/", (req, res) => {
    res.render("quiz");
});

//Start server 
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});