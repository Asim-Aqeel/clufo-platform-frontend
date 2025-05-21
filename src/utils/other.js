export const getRatingStatus = rating => {
  let ratingStatus = 'Excellent';
  if (rating <= 2) ratingStatus = 'Bad';else if (rating > 2 && rating <= 3) ratingStatus = 'Good';else if (rating > 3 && rating <= 4) ratingStatus = 'Best';
  return ratingStatus;
};