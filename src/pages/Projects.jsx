import { useRef, useState } from 'react'
import projects from '../data/projects.js'

function ProjectPreview({ project }) {
  if (project.previewImage) {
    const image = <img src={project.previewImage} alt={project.previewAlt} loading="lazy" />
    return (
      <figure className="project-image-display">
        {project.repo ? (
          <a className="project-image-link" href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`} title="View the repo">
            {image}
          </a>
        ) : image}
      </figure>
    )
  }

  return (
    <div className="project-image-placeholder" role="img" aria-label={project.imagePlaceholder || project.title}>
      <span aria-hidden="true">✧</span>
      <p>{project.imagePlaceholder}</p>
    </div>
  )
}

function ProjectGallery({ images }) {
  const dialogRef = useRef(null)
  const [active, setActive] = useState(null)

  function open(image) {
    setActive(image)
    dialogRef.current?.showModal()
  }

  return (
    <>
      <ul className="project-gallery" aria-label="Figures">
        {images.map((image) => (
          <li key={image.caption}>
            <button type="button" className="project-gallery-item" onClick={() => open(image)}>
              <img src={image.src} alt={image.alt} loading="lazy" />
              <span>{image.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialogRef}
        className="project-lightbox"
        aria-label={active?.caption}
        onClick={(event) => { if (event.target === dialogRef.current) dialogRef.current.close() }}
        onClose={() => setActive(null)}
      >
        {active && (
          <figure>
            <img src={active.src} alt={active.alt} />
            <figcaption>{active.caption}</figcaption>
          </figure>
        )}
        <button type="button" className="project-lightbox-close" onClick={() => dialogRef.current.close()} aria-label="Close">✕</button>
      </dialog>
    </>
  )
}

function Projects() {
  return (
    <main className="content-page projects-page">
      <section className="page-intro projects-intro" aria-labelledby="projects-page-title">
        <p className="section-label">THINGS I’VE BEEN MAKING</p>
        <h1 id="projects-page-title">My projects</h1>
        <p>A growing collection of projects I’ve built, and how they came together.</p>
        <span className="page-spark" aria-hidden="true">◇</span>
      </section>

      <section className="project-accordion-list" aria-label="Projects">
        {projects.map((project) => (
          <details className={`project-accordion ${project.accent}`} key={project.slug}>
            <summary className="project-accordion-summary">
              <div>
                <p className="project-detail">{project.detail}</p>
                <h2>{project.title}</h2>
                <p className="project-accordion-teaser">{project.description}</p>
              </div>
              <span className="project-accordion-toggle" aria-hidden="true">✧</span>
            </summary>
            <div className="project-accordion-body">
              <ProjectPreview project={project} />
              <div className="project-accordion-content">
                <p>{project.overview}</p>
                <ul>
                  {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
                <p className="project-stack"><span>Built with</span> {project.stack}</p>
                {project.links && (
                  <div className="project-links">
                    {project.links.map((link) => (
                      <a
                        className="project-live-link"
                        key={link.href}
                        href={link.href}
                        {...(link.download ? { download: link.download } : { target: '_blank', rel: 'noreferrer' })}
                      >
                        {link.label} <span aria-hidden="true"></span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
              {project.gallery && <ProjectGallery images={project.gallery} />}
            </div>
          </details>
        ))}
        <p className="projects-signoff">More coming soon... <span aria-hidden="true">✿</span></p>
      </section>
    </main>
  )
}

export default Projects
