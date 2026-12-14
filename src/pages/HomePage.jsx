import { Link } from 'react-router-dom'
import { useProjects } from '../context/ProjectContext'

export default function HomePage() {
  const { projects } = useProjects()
  return (
    <>
      <h1>เว็บแนะนำโครงการนักศึกษา</h1>
      <p>มีโครงการทั้งหมด {projects.length} รายการ</p>
      <Link to="/items">ดูโครงการ →</Link>
    </>
  )
}
