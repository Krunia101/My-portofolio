/* eslint-disable @typescript-eslint/no-explicit-any */
import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

// GET /api/certificates
export async function GET() {
  try {
    // Folder target di public
    const dir = path.join(process.cwd(), "public/certificate");

    // Ambil semua file di folder
    const files = fs.readdirSync(dir);

    // Filter hanya file yang valid (pdf, png, jpg, jpeg, webp)
    const validExtensions = [".pdf", ".png", ".jpg", ".jpeg", ".webp"];

    const data = files
      .filter((file) => validExtensions.includes(path.extname(file).toLowerCase()))
      .map((file) => {
        const ext = path.extname(file).toLowerCase();
        const type = ext === ".pdf" ? "pdf" : "image";

        // Buat nama rapi tanpa ekstensi
        const cleanName = file
          .replace(/_/g, " ")
          .replace(/-/g, " ")
          .replace(ext, "")
          .replace(/\s+/g, " ")
          .trim();

        return {
          name: cleanName,
          file: `/certificate/${file}`,
          type,
        };
      });

    return NextResponse.json(data);
  } catch (err: any) {
    console.error("Error reading certificates folder:", err);
    return NextResponse.json({ error: "Failed to read certificates" }, { status: 500 });
  }
}
