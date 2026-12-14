import ProjectCard from '../components/ProjectCard'
import ProjectForm from '../components/ProjectForm'
import StatusMessage from '../components/StatusMessage'
import { useProjects } from '../context/ProjectContext'

export default function ItemsPage() {
  console.log('[render] ItemsPage')
  const { projects, addProject, loading, error } = useProjects()
  return (
    <div className="cols">
      <section>
        <h2>รายการโครงการ</h2>
        <StatusMessage loading={loading} error={error} empty={!projects.length} />
        {projects.map((p) => <ProjectCard key={p.id} {...p} />)}
      </section>
      <section>
        <h2>เพิ่มโครงการ</h2>
        <ProjectForm onSubmit={addProject} />
      </section>
    </div>
  )
}
