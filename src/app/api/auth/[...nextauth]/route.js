import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

/**
 * NextAuth Configuration Options
 * We use CredentialsProvider for email/password login
 */
export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {}, // We define our own form, so this can be empty

      async authorize(credentials) {
        const { email, password } = credentials;

        try {
          // 1. Connect to DB
          await dbConnect();

          // 2. Find user by email
          const user = await User.findOne({ email });

          if (!user) {
            return null; // User not found
          }

          // 3. Compare passwords using bcrypt
          const passwordsMatch = await bcrypt.compare(password, user.password);

          if (!passwordsMatch) {
            return null; // Password incorrect
          }

          // 4. If all good, return the user object (excluding password)
          return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
          };
        } catch (error) {
          console.log("Auth Error: ", error);
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: "jwt", // Use JSON Web Tokens for session management
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/", // Redirect to home page if user needs to sign in
  },
};

const handler = NextAuth(authOptions);

// Next.js App Router requires exporting the handler for GET and POST
export { handler as GET, handler as POST };
