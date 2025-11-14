import express from "express";

const router = express.Router();

router.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error(err);
      return res.send("Error signing out");
    }
    res.redirect("/login");
  });
});

export default router;