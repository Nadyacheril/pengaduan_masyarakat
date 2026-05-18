exports.checkRole = (...roles) => {
  return (req, res, next) => {

    // ❗ CEK USER DULU (INI YANG BIKIN 500)
    if (!req.user || !req.user.role) {
      return res.status(401).json({
        message: 'Unauthorized - user tidak ada'
      });
    }

    // 🔥 superadmin bypass
    if (req.user.role === 'superadmin') return next();

    // ❗ ROLE CHECK
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'Akses ditolak (role tidak sesuai)',
        your_role: req.user.role,
        allowed: roles
      });
    }

    next();
  };
};