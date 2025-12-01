/*import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const secret_key = process.env.JWT_SECRET_KEY;

export const generateToken = (userData) => {
  const user = { id: userData.id, email: userData.email };
  const expiration = { expiresIn: "1h" };

  return jwt.sign(user, secret_key, expiration);
};

const token = generateToken({ id: "1", email: "test@gmail.com" });*/

import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

// Ruta absoluta al archivo .env
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, "../../.env") }); // ajustá si tu .env está más arriba

const secret_key = process.env.JWT_SECRET_KEY;

if (!secret_key) {
  throw new Error(
    "❌ JWT_SECRET_KEY no está definida. Verificá tu archivo .env"
  );
}

export const generateToken = (userData) => {
  const user = { id: userData.id, email: userData.email };
  const expiration = { expiresIn: "1h" };
  return jwt.sign(user, secret_key, expiration);
};

//const token = generateToken({ id: "1", email: "test@gmail.com" });
//console.log("✅ Token generado:", token);
