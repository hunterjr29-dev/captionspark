import NextAuth from 'next-auth'
import EmailProvider from 'next-auth/providers/email'
import nodemailer from 'nodemailer'
import type { NextAuthOptions } from 'next-auth'

const transporter = nodemailer.createTransport(process.env.SMTP_URL || '')

export const authOptions: NextAuthOptions = {
  providers: [
    EmailProvider({
      server: process.env.SMTP_URL,
      from: process.env.EMAIL_FROM || 'no-reply@captionspark.example'
    })
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: 'jwt'
  },
  pages: {
    signIn: '/api/auth/signin'
  },
  callbacks: {
    async session({ session, token }) {
      session.user = session.user || {}
      session.user.email = session.user.email ?? (token.email as string)
      return session
    }
  }
}

export default NextAuth(authOptions)
