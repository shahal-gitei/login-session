import express from "express";
import nocache from "nocache";
import { sessionMiddle, checkAuth } from "./middlewares.js";
import loginRoute from "./routes/login-route.js";
import logoutRoute from "./routes/logout-route.js";

const app = express();
const port = process.env.PORT ||3000;

// Middlewares
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(sessionMiddle);
app.use(nocache());

// routes
app.use(loginRoute);
app.use(logoutRoute);

// home page
app.get("/", checkAuth, (req, res) => {
  res.render("index", { user: req.session.user });
});

app.use((req, res) => {
  res.status(404).send("<h1>404, Page not found</h1>");
});

app.listen(port, () => console.log(`Server running on port http://localhost:${port}`));