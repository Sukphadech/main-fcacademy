"use client";

import { useState } from "react";
import AdminGuard from "@/components/AdminGuard";
import { supabase } from "@/lib/supabaseClient";



type DraftImage = {
  id: string;
  file: File;
  preview: string;
  order: number;
};

export default function AdminGalleryPage() {
  const [images, setImages] = useState<DraftImage[]>([]);



  // 1️⃣ เลือกรูป
  const handleSelectImages = (files: FileList | null) => {
    if (!files) return;
    const newImages: DraftImage[] = Array.from(files).map((file, index) => ({
      id: crypto.randomUUID(),
      file,
      preview: URL.createObjectURL(file),
      order: images.length + index + 1,
    }));

    setImages((prev) => [...prev, ...newImages]);
  };
  
  const moveImage = (index: number, direction: "up" | "down") => {
    setImages((prev) => {
      const newArr = [...prev];
      const target = index + (direction === "up" ? -1 : 1);

      if (target < 0 || target >= newArr.length) return prev;

      // สลับตำแหน่ง
      [newArr[index], newArr[target]] = [newArr[target], newArr[index]];

      // จัดลำดับใหม่
      return newArr.map((img, i) => ({
        ...img,
        order: i + 1,
      }));
    });
  };

 async function uploadAndSave() {
    for (let i = 0; i < images.length; i++) {
      const file = images[i].file;

      const filePath = generateFileName(i, file);

      // 1️⃣ upload
      const { error: uploadError } = await supabase.storage
        .from("gallery")
        .upload(filePath, file);

      if (uploadError) {
        console.error(uploadError);
        alert("Upload failed");
        return;
      }

      // 2️⃣ get public url
      const { data } = supabase.storage
        .from("gallery")
        .getPublicUrl(filePath);

      // 3️⃣ insert table
      const { error: insertError } = await supabase
        .from("gallery_images")
        .insert({
          image_url: data.publicUrl,
          storage_path: filePath,
          order_index: i + 1,
          month: "2025-01",
        });

      if (insertError) {
        console.error(insertError);
        alert("Insert failed");
        return;
      }
    }

    alert("Publish สำเร็จ 🎉");
    setImages([]); // reset UI
  }



  function generateFileName(index: number, file: File) {
    const now = new Date();

    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");

    const hh = String(now.getHours()).padStart(2, "0");
    const min = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");

    const ext = file.name.split(".").pop();

    return `${yyyy}${mm}${dd}_${hh}${min}${ss}_${index + 1}.${ext}`;
  }




  return (
    <AdminGuard>
    <div className="space-y-8">
      {/* Upload Zone */}
      <section className="bg-white  text-black  p-6 rounded-xl ">
        <h2 className="text-lg font-bold mb-4">Upload Images</h2>

        <input
          id="upload-input"
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => handleSelectImages(e.target.files)}
          className="hidden"
        />
        <label
          htmlFor="upload-input"
          className="inline-flex items-center gap-3 px-6 py-3
                    bg-blue-600 text-white rounded-lg cursor-pointer
                    hover:bg-blue-500 transition"
        >
          📤 เลือกรูปภาพ
        </label>
        <p className="text-sm text-gray-500 mt-2">รองรับหลายไฟล์ (เลือกได้ครั้งละหลายรูป)</p>


      </section>

  

  

      {/* Preview Zone */}
      <section className="bg-white  text-black p-6 rounded-xl">
        <h2 className="text-lg font-bold mb-4">Preview & Order</h2>

        {images.length === 0 && (
          <p className="text-gray-500">ยังไม่มีรูปที่เลือก</p>
        )}

        <div className="grid grid-cols-2 gap-4">
          {images.map((img, index) => (
            <div
              key={img.id}
              className="border rounded-lg p-2 space-y-2"
            >
              <img
                src={img.preview}
                className="w-full h-40 object-cover rounded"
              />

              <div className="flex justify-between items-center">
                <span className="text-sm">
                  ลำดับ: <b>{img.order}</b>
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={() => moveImage(index, "up")}
                    className="px-2 py-1 bg-gray-200 rounded"
                  >
                    ↑
                  </button>
                  <button
                    onClick={() => moveImage(index, "down")}
                    className="px-2 py-1 bg-gray-200 rounded"
                  >
                    ↓
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* ⬆⬆⬆ ตรงนี้แหละ */}
        <br />
        {/* Confirm Publish */}
        <button
          disabled={images.length === 0}
          onClick={async () => {
            try {
              await uploadAndSave(images); // ✅ ส่ง images ทั้งชุด
            } catch (err) {
              console.error(err);
              alert("เกิดข้อผิดพลาดในการ publish");
            }
          }}
          className="
            px-10 py-4
            bg-green-600 text-white text-lg font-semibold
            rounded-xl
            hover:bg-green-500
            disabled:opacity-40
            disabled:cursor-not-allowed
            transition
          "
        >
          Publish
        </button>
      </section>
    

    </div>
    </AdminGuard>
  );
}
