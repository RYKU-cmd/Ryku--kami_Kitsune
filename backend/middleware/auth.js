
// ryku/backend/middleware/auth.js
import jwt from 'jsonwebtoken';

export const auth = (req, res, next) => {
  const header = req.header('Authorization');
  if (!header) return res.status(401).json({ message: 'No Authorization header' });

  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match) return res.status(401).json({ message: 'Invalid Bearer token format' });

  const token = match[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;               // e.g., { sub, email, orgId, roles, ... }
    return next();
  } catch {'catch' (err) 
    return res.status(401).json({ message: 'Invalid token', error: err.message });
  }}
