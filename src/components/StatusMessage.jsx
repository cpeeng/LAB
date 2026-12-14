export default function StatusMessage({ loading, error, empty }) {
  if (loading) return <p role="status">กำลังโหลด... (Loading)</p>
  if (error) return <p role="alert" className="err">เกิดข้อผิดพลาด (Error): {error}</p>
  if (empty) return <p>ยังไม่มีข้อมูล (Empty)</p>
  return null
}
