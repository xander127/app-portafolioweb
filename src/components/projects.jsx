import '../components-styles/projects.css'
import { useEffect, useState } from 'react'

const GITHUB_USERNAME = 'xander127'

const FALLBACK_PROJECTS = [
    {
        name: 'JotCards',
        description: 'Proyecto basado en un juego de cartas con preguntas y retos',
        language: 'HTML - CSS - JS',
        html_url: 'https://github.com/xander127/jotcards',
        homepage: 'https://jotcards.vercel.app',
        stargazers_count: 0,
    },
    {
        name: 'Pokedex',
        description: 'Aplicación web inspirada en el universo Pokémon',
        language: 'HTML - CSS - JS',
        html_url: 'https://github.com/xander127/Pokedex',
        homepage: 'https://pokedex-ten-mu-29.vercel.app/',
        stargazers_count: 0,
    },
    {
        name: 'NEXTJS-DASHBOARD',
        description: 'App web con Next.js',
        language: 'TypeScript',
        html_url: 'https://github.com/xander127/NEXTJS-DASHBOARD',
        homepage: 'https://nextjs-dashboard-lyart-three-7ii0kck55e.vercel.app',
        stargazers_count: 0,
    },
]

export function Projects() {
    const [projects, setProjects] = useState(FALLBACK_PROJECTS)
    const [status, setStatus] = useState('loading')

    useEffect(() => {
        const controller = new AbortController()

        async function loadProjects() {
            try {
                const response = await fetch(
                    `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
                    { signal: controller.signal },
                )

                if (!response.ok) {
                    throw new Error('No se pudieron cargar los proyectos de GitHub.')
                }

                const repositories = await response.json()
                const featuredProjects = repositories
                    .filter((repository) =>
                        !repository.fork
                        && !repository.archived
                        && repository.name !== 'app-portafolioweb'
                        && repository.name !== 'xander127.github.com'
                        && repository.name !== 'git-synopsis-assessment'
                    )
                    .sort((first, second) =>
                        new Date(second.updated_at).getTime() - new Date(first.updated_at).getTime()
                    )
                    .slice(0, 6)

                if (featuredProjects.length > 0) {
                    setProjects(featuredProjects)
                }
                setStatus('ready')
            } catch (error) {
                if (error.name !== 'AbortError') {
                    setStatus('fallback')
                }
            }
        }

        loadProjects()
        return () => controller.abort()
    }, [])

    return (
        <section className="projects-container" id="projects">
            <h4>Proyectos</h4>
            <h2>Mi trabajo</h2>
            <p>
                Aquí puedes ver algunos de mis proyectos más recientes.
            </p>

            {status === 'loading' && (
                <p className="projects-status" role="status">Cargando proyectos desde GitHub...</p>
            )}

            <div className="projects-grid">
                {projects.map((project) => (
                    <article className="project-card" key={project.id ?? project.name}>
                        <div className="project-card-header">
                            <span className="project-icon" aria-hidden="true">&lt;/&gt;</span>
                            {project.language && (
                                <span className="project-language">{project.language}</span>
                            )}
                        </div>

                        <h3>{project.name}</h3>
                        <p>
                            {project.description || 'Proyecto desarrollado y publicado en GitHub.'}
                        </p>

                        <div className="project-links">
                            <a href={project.html_url} target="_blank" rel="noreferrer">
                                Ver código
                            </a>
                            {project.homepage && (
                                <a
                                    className="project-demo-link"
                                    href={project.homepage}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Ver proyecto
                                </a>
                            )}
                        </div>
                    </article>
                ))}
            </div>

            <a
                className="github-profile-link"
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noreferrer"
            >
                Ver todos mis repositorios en GitHub
            </a>
        </section>
    );
}


