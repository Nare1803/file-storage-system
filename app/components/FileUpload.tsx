"use client";

import { supabase } from "@/lib/supabase";
import { useState } from "react";

interface FileUploadProps {
  onUpload: (url: string) => void;
  currentUrl?: string | null;
}

export function FileUpload({ onUpload, currentUrl }: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10MB.");
      return;
    }

    setError("");
    setUploading(true);

    const filename = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;

    const { data, error: uploadError } = await supabase.storage
      .from("doctor-documents")
      .upload(filename, file, {
        contentType: "application/pdf",
        upsert: false,
      });

    if (uploadError) {
      setError("Upload failed: " + uploadError.message);
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage
      .from("doctor-documents")
      .getPublicUrl(data.path);

    onUpload(urlData.publicUrl);
    setUploading(false);
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        Medical Diploma / Certificate (PDF)
      </label>

      <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-400 transition-colors">
        <input
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileChange}
          disabled={uploading}
          className="hidden"
          id="pdf-upload"
        />
        <label htmlFor="pdf-upload" className="cursor-pointer">
          <div className="text-4xl mb-2">📄</div>
          <p className="text-sm text-gray-600">
            {uploading ? "Uploading..." : "Click to upload PDF"}
          </p>
          <p className="text-xs text-gray-400 mt-1">PDF only, max 10MB</p>
        </label>
      </div>

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      {currentUrl && (
        <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 rounded-lg p-3">
          <span>✅ Document uploaded</span>
          <a
            href={currentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-medium"
          >
            View PDF ↗
          </a>
        </div>
      )}
    </div>
  );
}