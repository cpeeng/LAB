import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { validate } from '../utils/validate'
import ProjectForm from '../components/ProjectForm'
import StatusMessage from '../components/StatusMessage'

const good = { title: 'A', email: 'a@b.com', category: 'Web', detail: 'รายละเอียดครบถ้วนดี' }

test('TC01 ข้อมูลถูกต้อง ไม่มี error', () => {
  expect(validate(good)).toEqual({})
})
test('TC02 อีเมลผิดรูปแบบ', () => {
  expect(validate({ ...good, email: 'abc' }).email).toBe('รูปแบบอีเมลไม่ถูกต้อง')
})
test('TC03 ส่งฟอร์มว่าง แสดง Validation และไม่บันทึก', async () => {
  const onSubmit = vi.fn()
  render(<ProjectForm onSubmit={onSubmit} />)
  await userEvent.click(screen.getByRole('button', { name: 'บันทึก' }))
  expect(screen.getByText('กรุณากรอกชื่อโครงการ')).toBeInTheDocument()
  expect(onSubmit).not.toHaveBeenCalled()
})
test('TC04 กรอกครบ เรียก onSubmit 1 ครั้ง', async () => {
  const onSubmit = vi.fn()
  const user = userEvent.setup()
  render(<ProjectForm onSubmit={onSubmit} />)
  await user.type(screen.getByLabelText(/ชื่อโครงการ/), good.title)
  await user.type(screen.getByLabelText(/อีเมล/), good.email)
  await user.selectOptions(screen.getByLabelText(/ประเภท/), good.category)
  await user.type(screen.getByLabelText(/รายละเอียด/), good.detail)
  await user.click(screen.getByRole('button', { name: 'บันทึก' }))
  expect(onSubmit).toHaveBeenCalledTimes(1)
})
test('TC05 แสดงสถานะ Loading', () => {
  render(<StatusMessage loading />)
  expect(screen.getByRole('status')).toHaveTextContent('Loading')
})
test('TC06 แสดงสถานะ Error', () => {
  render(<StatusMessage error="ล้มเหลว" />)
  expect(screen.getByRole('alert')).toHaveTextContent('ล้มเหลว')
})
test('TC07 แสดงสถานะ Empty', () => {
  render(<StatusMessage empty />)
  expect(screen.getByText(/Empty/)).toBeInTheDocument()
})
