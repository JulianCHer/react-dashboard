import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { prisma } from "@/lib/prisma";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,

      profile(profile) {
        
        // NextAuth necesita que le retornes estos 4 campos básicos para funcionar
        return {
          id: profile.sub,
          name: profile.given_name,
          lastname : profile.family_name,
          email: profile.email,
          image: profile.picture,
          emailVerified: profile.email_verified
        }
      }
    }),
  ],

  callbacks: {
    // Aquí recibimos el "user" (lo que retornaste arriba) y el "profile" (el JSON completo de Google)
    async signIn({ user, account, profile }) {
      
      // if (account?.provider === "google") {
      //   try {
      //     // 1. Buscamos si ya existe el correo
      //     const usuarioExistente = await prisma.user.findUnique({
      //       where: { email: user.email as string }
      //     });

      //     // 2. Si no existe, lo creamos
      //     if (!usuarioExistente) {
      //       await prisma.user.create({
      //         data: {
      //           email: user.email as string,
      //           name: user.name, 
      //           // Sacamos el apellido y la verificación directo del JSON crudo de Google
      //           lastname: profile?.family_name, 
      //           emailVerified: profile?.email_verified ? true : false,
      //           googleId: user.id, 
      //           image: user.image,
      //         }
      //       });
      //       console.log("¡Usuario guardado en la base de datos!");
      //     }
          
      //     return true; // Pasa adelante
          
      //   } catch (error) {
      //     console.error("Error guardando en Prisma:", error);
      //     return false; // Bloquea el paso si hay error
      //   }
      // }
      console.log("Mostramos el dato de prisma.user: "+ prisma.user);
      return true; 
    }
  }
});

export { handler as GET, handler as POST };