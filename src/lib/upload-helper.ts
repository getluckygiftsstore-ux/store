import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

/**
 * رفع صورة لـ Supabase Storage وإرجاع الـ URL العام
 */
export async function uploadProductImage(file: File): Promise<string> {
  const ext = file.name.split(".").pop()
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
  const filePath = `products/${fileName}`

  const { error } = await supabase.storage
    .from("products")  // اسم الـ bucket
    .upload(filePath, file, { upsert: false })

  if (error) throw new Error(`فشل رفع الصورة: ${error.message}`)

  const { data } = supabase.storage
    .from("products")
    .getPublicUrl(filePath)

  return data.publicUrl
}

/**
 * حذف صورة من Supabase Storage
 */
export async function deleteProductImage(url: string): Promise<void> {
  // استخراج الـ path من الـ URL
  const path = url.split("/storage/v1/object/public/products/")[1]
  if (!path) return

  await supabase.storage.from("products").remove([`products/${path}`])
}
