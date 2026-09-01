export function relativeTime(date: string | Date): string {
  const timestamp = typeof date === "string" ? new Date(date) : date;
  const now = new Date();

  const diff = now.getTime() - timestamp.getTime();
  const seconds = Math.floor(diff / 1000);

  if (seconds < 0) {
    return "Opened just now";
  }

  if (seconds < 60) {
    return "Opened just now";
  }

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return `Opened ${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `Opened ${hours} hour${hours === 1 ? "" : "s"} ago`;
  }

  const days = Math.floor(hours / 24);

  if (days < 7) {
    return `Opened ${days} day${days === 1 ? "" : "s"} ago`;
  }

  const weeks = Math.floor(days / 7);

  if (weeks < 4) {
    return `Opened ${weeks} week${weeks === 1 ? "" : "s"} ago`;
  }

  const months = Math.floor(days / 30);

  if (months < 12) {
    return `Opened ${months} month${months === 1 ? "" : "s"} ago`;
  }

  const years = Math.floor(days / 365);

  return `Opened ${years} year${years === 1 ? "" : "s"} ago`;
}
