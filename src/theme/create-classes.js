import ThemeConfig from '.';

// ----------------------------------------------------------------------

export function createClasses(className) {
  return `${ThemeConfig.classesPrefix}__${className}`;
}
