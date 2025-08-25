import mongoose from 'mongoose';

export const getSystemStatus = (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1; // 1 = connected
  res.json({
    db: dbStatus,
    timestamp: new Date().toISOString(),
  });
};
