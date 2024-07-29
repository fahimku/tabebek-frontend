export const removeDuplicates = (array) => {
  const uniqueArray = array.reduce((acc, current) => {
    const existingObject = acc.find((item) => item.id === current.id);

    if (!existingObject) {
      return [...acc, current];
    }

    return acc;
  }, []);

  return uniqueArray;
};

export const addOrReplace = (arr, newObj) => [...arr.filter((o) => o?.id !== newObj?.id), { ...newObj }];
