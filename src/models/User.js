import mongoose from "mongoose";

// Define the User Schema
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide a name"],
  },
  email: {
    type: String,
    required: [true, "Please provide an email"],
    unique: true, // Ensure no two users have the same email
  },
  password: {
    type: String,
    required: [true, "Please provide a password"],
  },
}, {
  // Automatically add createdAt and updatedAt timestamps
  timestamps: true,
});

// Create the model. If it already exists (e.g. during hot reloads), use the existing one.
const User = mongoose.models.User || mongoose.model("User", UserSchema);

export default User;
