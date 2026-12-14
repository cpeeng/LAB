import { createContext, useContext, useState } from 'react'
import useFetchProjects from '../hooks/useFetchProjects'

const ProjectContext = createContext(null)

export function ProjectProvider({ children }) {
  const { projects, setProjects, loading, error } = useFetchProjects()
  const addProject = (p) =>
    setProjects((list) => [...list, { ...p, id: Date.now() }])

  return (
    <ProjectContext.Provider value={{ projects, addProject, loading, error }}>
      {children}
    </ProjectContext.Provider>
  )
}

export const useProjects = () => useContext(ProjectContext)
