export function validate({ title, email, category, detail }) {
  const errors = {}
  if (!title.trim()) errors.title = 'กรุณากรอกชื่อโครงการ'
  if (!email.trim()) errors.email = 'กรุณากรอกอีเมล'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'รูปแบบอีเมลไม่ถูกต้อง'
  if (!category) errors.category = 'กรุณาเลือกประเภท'
  if (detail.trim().length < 10) errors.detail = 'รายละเอียดต้องมีอย่างน้อย 10 ตัวอักษร'
  return errors
}
