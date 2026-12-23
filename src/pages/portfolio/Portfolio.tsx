import PortfolioEntry, {
  type IPortfolioEntry,
} from "@/components/portfolio/entry/PortfolioEntry";
import projects from "@/data/projects.json";

const PortfolioPage = () => {
  const persProjects = projects.filter(
    (project) => project.category === "Personal Projects",
  );

  const proProjects = projects.filter(
    (project) => project.category === "Professional Projects",
  );

  return (
    <section id="portfolio" className="max-w-6xl mx-auto p-4">
      <h2 className="lg:text-4xl md:text-1xl font-bold mb-4">Portfolio</h2>
      <h3 className="lg:text-2xl md:text-1xl font-bold mb-4">
        Personal Projects
      </h3>
      <div className="w-11/12 mx-auto grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-6">
        {persProjects?.map((project: IPortfolioEntry) => (
          <PortfolioEntry
            key={project.projectTitle}
            projectScreenshot={project.projectScreenshot}
            projectTitle={project.projectTitle}
            projectTechnologies={project.projectTechnologies}
            projectDescription={project.projectDescription}
            projectGithubUrl={project.projectGithubUrl}
          />
        ))}
      </div>
      <h3 className="lg:text-2xl md:text-1xl font-bold my-4">
        Professional Projects
      </h3>
      <div className="w-11/12 mx-auto grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-6">
        {proProjects?.map((project: IPortfolioEntry) => (
          <PortfolioEntry
            key={project.projectTitle}
            projectScreenshot={project.projectScreenshot}
            projectTitle={project.projectTitle}
            projectTechnologies={project.projectTechnologies}
            projectDescription={project.projectDescription}
            projectGithubUrl={project.projectGithubUrl}
          />
        ))}
      </div>
    </section>
  );
};

export default PortfolioPage;
