import yaml from 'js-yaml';

/**
 * Load YAML content from string
 * @param content - YAML content as string
 * @returns Parsed YAML object
 */
export function loadYamlFileSync(content: string): Record<string, unknown> {
  try {
    const parsed = yaml.load(content);
    return (parsed || {}) as Record<string, unknown>;
  } catch (error) {
    console.error('Failed to parse YAML:', error);
    return {};
  }
}
