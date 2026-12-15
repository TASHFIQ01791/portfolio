export const PROJECT_FILTER_EVENT = "projects:filter";

/** Tells the Projects section to switch to a category (e.g. "hardware"). */
export function requestProjectFilter(category: string) {
  window.dispatchEvent(new CustomEvent(PROJECT_FILTER_EVENT, { detail: category }));
}