import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(403).json({ message: 'Token missing' });

  jwt.verify(token, process.env.JWT_SECRET, (err, payload) => {
    if (err) return res.status(401).json({ message: 'Invalid token' });
    req.user = payload; // payload should contain { id, email, role }
    next();
  });
};

// middleware memastikan user hanya mengedit profilnya sendiri
export const ensureSelf = (req, res, next) => {
  const userIdFromToken = req.user?.id;
  const targetUserId = parseInt(req.params.id || req.body.id, 10);
  if (!userIdFromToken || userIdFromToken !== targetUserId) {
    return res.status(403).json({ message: 'Forbidden: can only edit your own profile' });
  }
  next();
};
