// Gives the header partial its cart count and flash messages on every page.
// req.flash() also clears the messages, so they are shown only once.
function setLocals(req, res, next) {
  const cart = req.session.cart || [];

  res.locals.cartCount = cart.reduce((total, item) => total + item.qty, 0);
  res.locals.flash = {
    success: req.flash("success"),
    error: req.flash("error")
  };

  next();
}

module.exports = setLocals;
