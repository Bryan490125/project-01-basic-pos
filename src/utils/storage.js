export const getSales = () =>
  JSON.parse(localStorage.getItem("sales")) || [];

export const saveSales = (sales) =>
  localStorage.setItem("sales", JSON.stringify(sales));
