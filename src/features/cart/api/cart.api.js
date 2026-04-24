export const addItemToCart = (prevItems, product) => {
  if (!product || !product._id) return prevItems;

  const existingItem = prevItems.find((item) => item._id === product._id);

  if (existingItem) {
    return prevItems.map((item) =>
      item._id === product._id
        ? { ...item, quantity: (item.quantity || 1) + 1 }
        : item
    );
  }

  return [...prevItems, { ...product, quantity: 1 }];
};

export const removeItemFromCart = (prevItems, id) => {
  return prevItems.filter((item) => item._id !== id);
};
