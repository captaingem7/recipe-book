import recipes from './recipes.json';

export { recipes };
export const categories = ['All', ...new Set(recipes.map((r) => r.category))];
