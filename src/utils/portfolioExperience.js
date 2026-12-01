export function getExperienceYears(startDate, currentDate = new Date()) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(startDate);
  if (!match) {
    throw new Error("Portfolio experienceStartDate must use YYYY-MM-DD.");
  }

  const [, yearText, monthText, dayText] = match;
  const startYear = Number(yearText);
  const startMonth = Number(monthText);
  const startDay = Number(dayText);
  const startDateUtc = new Date(
    Date.UTC(startYear, startMonth - 1, startDay),
  );
  if (
    startMonth < 1 ||
    startMonth > 12 ||
    startDay < 1 ||
    startDateUtc.getUTCFullYear() !== startYear ||
    startDateUtc.getUTCMonth() !== startMonth - 1 ||
    startDateUtc.getUTCDate() !== startDay
  ) {
    throw new Error("Portfolio experienceStartDate is not a valid date.");
  }

  const currentYear = currentDate.getUTCFullYear();
  const today = Date.UTC(
    currentYear,
    currentDate.getUTCMonth(),
    currentDate.getUTCDate(),
  );
  const anniversary = Date.UTC(currentYear, startMonth - 1, startDay);
  const fullYears = currentYear - startYear - (today < anniversary ? 1 : 0);

  return Math.max(0, fullYears);
}
