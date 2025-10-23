export const parseBalance = (stringBalance) => {
  if (typeof stringBalance !== "string") {
    return 0;
  }
  // Elimina el $, la coma y espacios
  const stringLimpia = stringBalance.replace(/[$,\s]/g, "");
  const balance = parseFloat(stringLimpia);

  return isNaN(balance) ? 0 : balance;
};
