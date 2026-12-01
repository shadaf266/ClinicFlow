import "dotenv/config";

const requiredVariables = ["MONGO_URI", "JWT_SECRET"];

export const validateEnv = () => {
  const missing = requiredVariables.filter((key) => !process.env[key]);

  if (missing.length) {
    throw new Error(`Missing required environment variable(s): ${missing.join(", ")}`);
  }

  return {
    port: Number(process.env.PORT) || 5000,
    mongoUri: process.env.MONGO_URI,
    clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
    nodeEnv: process.env.NODE_ENV || "development",
  };
};
