const SAMPLE = [
  { id: 1, title: 'ระบบยืมคืนอุปกรณ์', email: 'lab@example.com', category: 'Web', detail: 'บันทึกการยืมคืนครุภัณฑ์ในห้องปฏิบัติการ' },
  { id: 2, title: 'เซนเซอร์วัดความชื้น', email: 'iot@example.com', category: 'IoT', detail: 'แจ้งเตือนความชื้นในแปลงเกษตร' },
]

// จำลอง API: ?demo=loading | error | empty
export function loadProjects(search = '') {
  const demo = new URLSearchParams(search).get('demo')
  return new Promise((resolve, reject) => {
    if (demo === 'loading') return
    setTimeout(() => {
      if (demo === 'error') reject(new Error('โหลดข้อมูลไม่สำเร็จ'))
      else resolve(demo === 'empty' ? [] : SAMPLE)
    }, 300)
  })
}
