// Usage: MONGODB_URI="mongodb+srv://..." node server/create-staff.js you@example.com "a long password"
import { createStaff } from "./auth.js";
const [email, password] = process.argv.slice(2);
if (!email || !password || password.length < 10) {
  console.error('Usage: node server/create-staff.js <email> "<password of 10+ characters>"');
  process.exit(1);
}
await createStaff(email, password);
console.log(`Staff account ready for ${email}`);
process.exit(0);
