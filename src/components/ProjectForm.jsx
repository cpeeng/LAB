import { useState } from 'react'
import { validate } from '../utils/validate'

const EMPTY = { title: '', email: '', category: '', detail: '' }

export default function ProjectForm({ onSubmit }) {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)

  const change = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value })
    setSaved(false)
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return
    onSubmit(values)
    setValues(EMPTY)
    setSaved(true)
  }

  const field = (name, label, control) => (
    <label>
      {label}
      {control}
      {errors[name] && <div className="err">{errors[name]}</div>}
    </label>
  )

  return (
    <form onSubmit={submit} noValidate>
      {field('title', 'ชื่อโครงการ', <input name="title" value={values.title} onChange={change} />)}
      {field('email', 'อีเมล', <input name="email" value={values.email} onChange={change} />)}
      {field('category', 'ประเภท',
        <select name="category" value={values.category} onChange={change}>
          <option value="">-- เลือก --</option>
          <option>Web</option><option>IoT</option><option>AI</option>
        </select>)}
      {field('detail', 'รายละเอียด', <textarea name="detail" value={values.detail} onChange={change} />)}
      <button type="submit">บันทึก</button>
      {saved && <p className="ok">บันทึกสำเร็จ</p>}
    </form>
  )
}
