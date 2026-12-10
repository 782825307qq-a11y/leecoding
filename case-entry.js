const caseDefinitions = {
  employment: {
    title: "精品就业班 · UI / 工作流",
    directory: "employment",
    firstPage: 4,
    lastPage: 24,
  },
  speaker: {
    title: "智能音箱 · IP 与成长体系",
    directory: "speaker",
    firstPage: 33,
    lastPage: 38,
  },
  wuniu: {
    title: "悟牛 APP · 0 到 1 K12",
    directory: "wuniu",
    firstPage: 39,
    lastPage: 52,
  },
};

const params = new URLSearchParams(window.location.search);
const projectKey = params.get("project");
const project = Object.hasOwn(caseDefinitions, projectKey) ? caseDefinitions[projectKey] : null;

function caseImageUrl(page) {
  return `./assets/portfolio/cases/${project.directory}/page-${String(page).padStart(2, "0")}.jpg?v=20260906-hq`;
}

if (project) {
  const lead = document.createElement("link");
  lead.rel = "preload";
  lead.as = "image";
  lead.fetchPriority = "high";
  lead.href = caseImageUrl(project.firstPage);
  document.head.append(lead);
}
