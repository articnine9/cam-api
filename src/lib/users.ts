import clientPromise from "./mongodb";
import bcrypt from "bcryptjs";

const dbName = process.env.MONGODB_DB as string;

export interface RegisterData {
  name: string;
  phone: string;
  altr_phone?: string;
  email: string;
  address: string;
  pincode: string;
  password: string;
}

export async function registerUser(data: RegisterData) {
  const client = await clientPromise;
  const db = client.db(dbName);
  const users = db.collection("users");

  const existing = await users.findOne({ email: data.email });
  if (existing) throw new Error("User already exists");

  const hashed = await bcrypt.hash(data.password, 10);
  const result = await users.insertOne({
    name: data.name,
    phone: data.phone,
    altr_phone: data.altr_phone || "",
    email: data.email,
    address: data.address,
    pincode: data.pincode,
    password: hashed,
    createdAt: new Date(),
  });

  return result.insertedId;
}

export async function loginUser(email: string, password: string) {
  const client = await clientPromise;
  const db = client.db(dbName);
  const users = db.collection("users");

  const user = await users.findOne({ email });
  if (!user) throw new Error("User not found");

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error("Invalid password");

  return { email: user.email, id: user._id };
}

export async function getUsers() {
  const client = await clientPromise;
  const db = client.db(dbName);
  return db
    .collection("users")
    .find({}, { projection: { password: 0 } })
    .toArray();
}

export async function deleteUser(email: string) {
  const client = await clientPromise;
  const db = client.db(dbName);
  return db.collection("users").deleteOne({ email });
}
