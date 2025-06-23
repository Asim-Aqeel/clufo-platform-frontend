export const getYearsPassed = (dateInput: string): number => {
  const from = new Date(dateInput);
  const now = new Date();

  let years = now.getFullYear() - from.getFullYear();

  // If we haven't yet hit this year's anniversary, subtract one
  const monthDiff = now.getMonth() - from.getMonth();
  const dayDiff   = now.getDate()  - from.getDate();
  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    years--;
  }
  return years;
};