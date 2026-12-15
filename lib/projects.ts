import { readdir, readFile } from "fs/promises";
import { join } from "path";

export interface Project {
  title: string;
  description: string;
  details?: string;
  impact?: string;
  tags: string[];
  images?: string[];
  url?: string;
  github?: string;
  year: number;
  order?: number;
}

// Projects live as JSON files in /projects so new work can be added without code.
export async function getProjects(): Promise<Project[]> {
  try {
    const dir = join(process.cwd(), "projects");
    const files = (await readdir(dir)).filter((f) => f.endsWith(".json"));
    const projects = await Promise.all(
      files.map(async (file) => JSON.parse(await readFile(join(dir, file), "utf-8")) as Project)
    );
    return projects.sort((a, b) => {
      if (a.order !== undefined && b.order !== undefined) return a.order - b.order;
      if (a.order !== undefined) return -1;
      if (b.order !== undefined) return 1;
      return b.year - a.year;
    });
  } catch {
    return [];
  }
}
