import React from 'react'
import { useFetchProject } from './fetchProjects'

const Projects = () => {
  const { isLoading, projects } = useFetchProject()

  if (isLoading) {
    return (
      <section className="projects">
        <h4>Loading...</h4>
      </section>
    )
  }

  return (
    <section className="projects">
      <div className="title">
        <h2>Projects</h2>
      </div>
      <div className="projects-center">
        {projects.map((project) => {
          const { id, title, img, url } = project
          return (
            <a
              href={url}
              key={id}
              target="_blank"
              rel="noreferrer"
              className="project"
            >
              <img src={img} alt={title} className="img" />
              <h4>{title}</h4>
            </a>
          )
        })}
      </div>
    </section>
  )
}

export default Projects
