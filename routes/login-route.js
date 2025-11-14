import express from "express";

const router = express.Router();
const USERNAME = "admin";
const PASSWORD = "12345";

router.get("/login", (req, res) => {
  if (req.session.user) {
    return res.redirect("/");
  } else if (req.session.incorrect) {
    req.session.incorrect = false;
    return res.render("login", { error: "Invalid username or password" });
  }
  res.render("login", { error: null });
});

router.post("/submit", (req, res) => {
  const { username, password } = req.body;

  if (username === USERNAME && password === PASSWORD) {
    req.session.user = username;
    res.redirect("/");
  } else {
    req.session.incorrect = true;
    res.redirect("/login");
  }
});

export default router;