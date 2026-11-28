// backend/middlewares/roleMiddleware.js

/**
 * Role-based Access Control (RBAC)
 * --------------------------------
 * Example:
 *   requireRoles("superadmin")
 *   requireRoles("doctor", "hospital_admin")
 */

export const requireRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user)
      return res.status(401).json({ message: "Not authenticated" });

    const userRoles = req.user.roles || [];

    const allowed = userRoles.some((r) => allowedRoles.includes(r));

    if (!allowed) {
      return res.status(403).json({
        message: "Forbidden: Insufficient role permission",
      });
    }

    next();
  };
};

/**
 * Hospital Scope Checker
 * -----------------------
 * Ensures user is operating inside their own hospital unless superadmin.
 */

export const requireHospitalScope = (field = "hospitalId") => {
  return (req, res, next) => {
    const user = req.user;

    if (!user) return res.status(401).json({ message: "Not authenticated" });

    // superadmin can bypass hospital scope
    if (user.roles.includes("superadmin")) return next();

    const hospitalId =
      req.params[field] || req.body[field] || req.query[field];

    if (!hospitalId)
      return res.status(400).json({ message: "Hospital ID missing" });

    if (String(user.hospital) !== String(hospitalId)) {
      return res.status(403).json({
        message: "Forbidden: Hospital scope restricted",
      });
    }

    next();
  };
};
