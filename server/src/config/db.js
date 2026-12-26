import mongoose from 'mongoose';

let isConnected = false;

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri || uri.includes('<username>') || uri.includes('<cluster>')) {
    console.warn(
      '[DB] MONGODB_URI is not configured with real credentials. Contact messages will not be persisted to MongoDB until configured.'
    );
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log('[DB] Connected to MongoDB.');
    return true;
  } catch (error) {
    isConnected = false;
    console.error('[DB] MongoDB connection failed:', error.message);
    return false;
  }
}

export function getDatabaseStatus() {
  return isConnected && mongoose.connection.readyState === 1;
}
