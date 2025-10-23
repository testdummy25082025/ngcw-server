// backend/middleware/authorizeRole.js
function authorizeRole(allowedRoles) {
  return (req, res, next) => {
    if (
      !req.user ||
      (!allowedRoles.includes(req.user.role.toLowerCase()) &&
        req.user.role.toLowerCase() !== "owner") // ✅ owner has full access
    ) {
      return res
        .status(403)
        .json({ error: "Access denied: insufficient privileges" });
    }
    next();
  };
}

module.exports = authorizeRole;
