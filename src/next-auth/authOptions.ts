import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";

export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      name: "mylogin",
      credentials: {
        email: { label: "email", type: "email" },
        password: { label: "password", type: "password" },
      },

      async authorize(credentials) {
        try {
          const res = await fetch(
            "https://ecommerce.routemisr.com/api/v1/auth/signin",
            {
              method: "POST",
              body: JSON.stringify({
                email: credentials?.email,
                password: credentials?.password,
              }),
              headers: {
                "content-type": "application/json",
              },
            },
          );

          const result = await res.json();

          if (!res.ok) {
            throw new Error(result.message);
          }

          const jwt: { id: string } = jwtDecode(result.token);

          return {
            id: jwt.id,
            name: result.user.name,
            email: result.user.email,
            accessToken: result.token,
          };
        } catch (err) {
          console.log(err);
          return null;
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user, trigger, session }) {
      // Initial login
      if (user) {
        token.id = user.id;

        
        token.routeToken = user.accessToken;

       
        token.accessToken = user.accessToken;

        token.name = user.name;
        token.email = user.email;
      }

      
      if (trigger === "update" && session) {
        if (session.user?.name !== undefined) {
          token.name = session.user.name;
        }

        if (session.user?.email !== undefined) {
          token.email = session.user.email;
        }

        if (session.user?.phone !== undefined) {
          token.phone = session.user.phone;
        }

        if (session.accessToken) {
          token.accessToken = session.accessToken;
        }
      }

      return token;
    },

    async session({ token, session }) {
      session.user = {
        ...session.user,
        id: token.id as string,
        name: token.name as string,
        email: token.email as string,
        phone: token.phone as string,
      };

      session.accessToken = token.accessToken as string;

      return session;
    },
  },

  pages: {
    signIn: "/signin",
  },
};
