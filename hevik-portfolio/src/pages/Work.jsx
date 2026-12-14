import ProjectCard from '../components/ProjectCard'
import projects from '../projects'

function Work() {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">My Work</h2>
      <div className="grid grid-cols-2 gap-6">
        {projects.map(project => (
          <ProjectCard
            key={project.title}
            title={project.title}
            date={project.date}
            description={project.description}
            image={project.image}
            repo={project.repo}
            link={project.link}
          />
        ))}
      </div>
    </div>
  )
}
export default Work
