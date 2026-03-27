"use server";

import { supabaseAdmin } from "@/lib/supabase-server";


export async function uploadDocument(formData: FormData) {
  const file = formData.get("file") as File;

  if (!file) throw new Error("No file provided");

  if (file.type !== "application/pdf") {
    throw new Error("Only PDF files are allowed");
  }

  if (file.size > 10 * 1024 * 1024) {
    throw new Error("File must be less than 10MB");
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const filename = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;

  const { data, error } = await supabaseAdmin.storage
    .from("doctor-documents")
    .upload(filename, buffer, {
      contentType: "application/pdf",
      upsert: false,
    });

  if (error) throw new Error(error.message);

  const { data: urlData } = supabaseAdmin.storage
    .from("doctor-documents")
    .getPublicUrl(data.path);

  return urlData.publicUrl;
}
