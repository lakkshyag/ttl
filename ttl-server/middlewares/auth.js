const { auth } = require('express-oauth2-jwt-bearer');

const checkJwt = auth({
  audience: process.env.AUTH0_AUDIENCE,
  issuerBaseURL: `https://${process.env.AUTH0_DOMAIN}/`,
  tokenSigningAlg: 'RS256'
});

const optionalAuth = (req, res, next) => {
  // If there's no Authorization header, just move to the controller as a guest
  if (!req.headers.authorization) {
    return next();
  }

  // If there IS a header, let the strict check validate it
  return checkJwt(req, res, next);
};

module.exports = { checkJwt, optionalAuth };