export type ExperimentStatus = "completed" | "incoming" | "in-progress";

export type ExperimentProject = {
  id: string;
  title: string;
  date: string;
  status: ExperimentStatus;
  image?: string;
  description?: string;
  link?: string;
};

export type ExperimentsData = {
  projects: ExperimentProject[];
  metadata: {
    totalCount: number;
    completedCount: number;
    incomingCOunt: number;
  };
};
