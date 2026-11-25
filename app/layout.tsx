import type { Metadata } from "next";
import "./globals.css";
import { Figtree } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import SupabaseProvider from "@/providers/SupabaseProvider";
import UserProvider from "@/providers/UserProvider";
import ModalProvider from "@/providers/ModalProvider";
import ToasterProvider from "@/providers/ToasterProvider";
import getSongsByUserId from "@/actions/getSongsByUserId";
import Player from "@/components/Player";


const figtree = Figtree({
  subsets: ["latin"]
})

export const metadata: Metadata = {
  title: "Spotify Clone",
  description: "Listen to your favorite music and discover new artists with our Spotify clone app.",
};

export const revalidate = 0;

export default async function RootLayout({ 
  children,
}: { 
  children: React.ReactNode
}) {
  const userSongs = await getSongsByUserId();

  return (
    <html
      lang="en"
      className={`${figtree.variable} ${figtree.variable} h-full antialiased`}
    >
      <body className={figtree.className}>
        <ToasterProvider />
        <SupabaseProvider>
          <UserProvider>
            <ModalProvider />
            <Sidebar songs={userSongs}>
              {children}
            </Sidebar>
            <Player />
          </UserProvider>
        </SupabaseProvider>
        </body>
    </html>
  );
}
