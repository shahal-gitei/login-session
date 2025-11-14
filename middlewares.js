import session from "express-session";

export const sessionMiddle = session({
  secret: "mySecretKey",
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 60000 * 60 },
});

export const checkAuth = (req, res, next) => {
  if (req.session.user) {
    next();
  } else {
    res.redirect("/login");
  }
};