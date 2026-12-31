import yaml from 'js-yaml';

export const loadYaml = async <T,>(path: string): Promise<T> => {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Could not load ${path}: ${response.status}`);
  return yaml.load(await response.text()) as T;
};
