
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function LogoutPage() {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Error al cerrar sesión:", error.message);
  }

  redirect("/login");
}
