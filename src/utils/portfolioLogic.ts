import {
  AspectRatioFormat,
  PortfolioCategory,
  PortfolioProject,
  PortfolioWorkCategory,
} from '../data/portfolioProjects';

/**
 * Returns the primary category of a project (first category in its categories array).
 */
export function getPrimaryCategory(project: PortfolioProject): PortfolioWorkCategory {
  return project.categories[0] ?? 'Estrategia y contenido';
}

/**
 * Filters unique portfolio projects by the selected category.
 * If 'Todos' is selected, returns all unique projects.
 */
export function filterProjectsByCategory(
  projects: PortfolioProject[],
  selectedCategory: PortfolioCategory
): PortfolioProject[] {
  const seenIds = new Set<string>();
  const uniqueProjects = projects.filter((p) => {
    if (seenIds.has(p.id)) return false;
    seenIds.add(p.id);
    return true;
  });

  if (selectedCategory === 'Todos') {
    return uniqueProjects;
  }

  return uniqueProjects.filter((project) =>
    project.categories.includes(selectedCategory)
  );
}

/**
 * Counts how many unique projects belong to a given category.
 */
export function getCategoryProjectCount(
  projects: PortfolioProject[],
  category: PortfolioCategory
): number {
  return filterProjectsByCategory(projects, category).length;
}

/**
 * Formats the aspect ratio code into a human-readable Spanish label.
 */
export function formatAspectRatioLabel(
  aspectRatio?: AspectRatioFormat
): string | null {
  if (!aspectRatio) return null;
  return aspectRatio === '9:16' ? 'Vertical 9:16' : 'Horizontal 16:9';
}

/**
 * Normalizes a string or string[] field (such as myRole or results) into a clean array
 * of non-empty strings. Returns an empty array if no content is provided.
 */
export function normalizeTextList(value?: string | string[]): string[] {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.map((item) => item.trim()).filter((item) => item.length > 0);
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? [trimmed] : [];
}

/**
 * Finds a project by ID or returns null if not found.
 */
export function findProjectById(
  projects: PortfolioProject[],
  projectId: string | null
): PortfolioProject | null {
  if (!projectId) return null;
  return projects.find((p) => p.id === projectId) ?? null;
}
