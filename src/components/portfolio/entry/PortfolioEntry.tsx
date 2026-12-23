import { getFullUrl } from "@/utils/url";

export interface IPortfolioEntry {
  category: string;
  projectScreenshot: string;
  projectTitle: string;
  projectTechnologies: string[];
  projectDescription: string;
  projectGithubUrl?: string;
}

const PortfolioEntry = ({
  projectScreenshot,
  projectTitle,
  projectTechnologies,
  projectDescription,
  projectGithubUrl,
}: Omit<IPortfolioEntry, "category">) => {
  return (
    <div className="border border-slate-700 rounded-lg p-4 bg-slate-800">
      <img
        src={getFullUrl(projectScreenshot)}
        alt={`${projectTitle} Screenshot`}
        width={350}
        height={200}
        className="rounded-lg"
      />
      <h4 className="text-xl font-semibold mt-2">{projectTitle}</h4>
      <div className="my-2">
        {projectGithubUrl && (
          <a
            href={`https://github.com/${projectGithubUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            View on GitHub
          </a>
        )}
        {!projectGithubUrl && (
          <span className="text-slate-400">No GitHub repository available</span>
        )}
      </div>
      <div className="my-2">
        {projectTechnologies.map((tech) => (
          <span
            key={tech}
            className="bg-slate-600 border rounded-lg p-1 mx-1 text-xs"
          >
            {tech}
          </span>
        ))}
      </div>
      <p className="text-slate-300 mt-1">{projectDescription}</p>
    </div>
  );
};

export default PortfolioEntry;
