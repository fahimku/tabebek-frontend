export const dayPropGetter = (viewType) => {
  if (viewType === 'day') {
    return {
      className: 'custom-today',
    };
  }
  return {};
};
