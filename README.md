# ฐานข้อมูลวัสดุธรรมชาติ (เว็บ static)

ไฟล์ทั้งหมดเป็น static ไม่ต้องมี backend:
- index.html  หน้าเว็บ (ข้อมูลวัสดุอยู่ในตัวแปร DATA ภายในไฟล์)
- banner.jpg  ภาพหน้าปก (เปลี่ยนภาพได้โดยใช้ชื่อเดิม)

## อัปโหลดขึ้น host ฟรี (เลือกอย่างใดอย่างหนึ่ง)

### Netlify (ง่ายที่สุด)
1. เข้า https://app.netlify.com/drop
2. ลากโฟลเดอร์ site (หรือแตก zip แล้วลากโฟลเดอร์) ไปวาง
3. ได้ลิงก์ทันที แก้ชื่อไซต์ได้ใน Site settings

### Cloudflare Pages
1. Workers & Pages > Create > Pages > Upload assets
2. ตั้งชื่อโปรเจกต์ แล้วอัปโหลดโฟลเดอร์ site > Deploy

### GitHub Pages
1. สร้าง repository ใหม่ แล้วอัปโหลดไฟล์ในโฟลเดอร์ site ไปที่ root
2. Settings > Pages > Source: Deploy from a branch > main / (root)
3. รอสักครู่ ลิงก์จะเป็น https://USERNAME.github.io/REPO/

หมายเหตุ: ฟอนต์ Noto Sans Thai โหลดจาก Google Fonts (ต้องออนไลน์) ถ้าออฟไลน์จะใช้ฟอนต์สำรองของระบบ
