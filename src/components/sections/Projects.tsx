import { client } from "@/lib/sanity";
import { projectsQuery } from "@/sanity/queries";

type Project = {
  _id: string;
  title: string;
  description: string;
  tags: string[];
  url: string;
  github: string;
};

export default async function Projects() {
  const projects: Project[] = await client.fetch(projectsQuery);

  return (
    <section>
      <h2>Projects</h2>
      <div>
        {projects.map((project) => (
          <div key={project._id}>
            {/* Left: text */}
            <div>
              <div>
                <h3>{project.title}</h3>
                {project.description && <p>{project.description}</p>}
                {project.tags?.length > 0 && (
                  <div>
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                )}
              </div>
              <div>
                {" "}
                <div>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
            <div></div>
          </div>
        ))}
      </div>
    </section>
  );
}
