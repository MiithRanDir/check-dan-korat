// upstream เป็น http:// ต้องเรียกจากฝั่ง server เท่านั้น (browser บล็อค mixed content)
// province=19 = นครราชสีมา (ตามรหัสจังหวัดในแอป "ด่าน มีด่านบอกด้วย")
const PROVINCE = "19";
const UPSTREAM = `http://plaifan.com/controllers/Make.php?fpost=getMakePost&province=${PROVINCE}`;

// cache 5 นาทีฝั่ง Vercel Data Cache — ลดการยิง upstream เพื่อไม่ให้ถูกบล็อค
export const revalidate = 300;

export async function GET() {
  try {
    const res = await fetch(UPSTREAM, { next: { revalidate: 300 } });
    // upstream ตอบ text มี \n นำหน้า ต้อง trim ก่อน parse
    const json = JSON.parse((await res.text()).trim());
    if (!Array.isArray(json)) throw new Error("unexpected upstream shape");
    return Response.json(json);
  } catch {
    return Response.json({ error: "upstream fetch failed" }, { status: 502 });
  }
}
