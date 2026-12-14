export default function ProjectCard({ title, category, detail }) {
  console.log('[render] ProjectCard:', title)
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{category} · {detail}</p>
    </div>
  )
}
