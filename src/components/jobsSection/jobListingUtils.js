const DAY_MS = 24 * 60 * 60 * 1000;

export const parseJobDate = (value) => {
  if (!value) return null;

  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);
  const timestamp = dateOnly
    ? Date.parse(`${value}T00:00:00.000Z`)
    : Date.parse(value);

  return Number.isNaN(timestamp) ? null : timestamp;
};

export const formatJobDate = (value) => {
  const timestamp = parseJobDate(value);
  if (timestamp === null) return "Not specified";

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(timestamp);
};

export const getDeadlineStatus = (deadline, applicationsOpen, now = new Date()) => {
  const timestamp = parseJobDate(deadline);
  if (timestamp === null) {
    return { label: "Not specified", isClosed: false, isClosingSoon: false };
  }

  const todayUtc = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate()
  );
  const deadlineUtc = Date.UTC(
    new Date(timestamp).getUTCFullYear(),
    new Date(timestamp).getUTCMonth(),
    new Date(timestamp).getUTCDate()
  );
  const daysRemaining = Math.floor((deadlineUtc - todayUtc) / DAY_MS);
  const isClosed = daysRemaining < 0 && applicationsOpen !== true;

  return {
    label: formatJobDate(deadline),
    isClosed,
    isClosingSoon: !isClosed && applicationsOpen !== true && daysRemaining <= 7,
  };
};

export const isRecentlyPosted = (postedAt, now = new Date()) => {
  const timestamp = parseJobDate(postedAt);
  if (timestamp === null) return false;

  const age = now.getTime() - timestamp;
  return age >= 0 && age <= 7 * DAY_MS;
};
