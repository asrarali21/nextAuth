import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { PrismaClient } from "@prisma/client";

const client = new PrismaClient()

const handler = NextAuth({
    providers : [
        CredentialsProvider({
    
    name: "Email",
   
    credentials: {
      email: { label: "email", type: "email", placeholder: "jsmith@gmail.com" },
      password: { label: "Password", type: "password" }
    },
    async authorize(credentials) {
            if (!credentials?.email || !credentials?.password) {
                    return null;
                }
            
      const user = await client.user.findUnique({
        where:{
          email:credentials.email
        }
      })
     

      if (user && user.password === credentials.password) {
          return user
      }else{
        return null
      }

    }
  }),
    ]
})

export { handler as GET, handler as POST }