const month = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sept",
  "Oct",
  "Nov",
  "Dec",
];

function returnDate(val: string | Date) {
  let date: Date;
  if (typeof val === "string") {
    date = new Date(val);
  } else {
    date = val;
  }
  return date;
}

export function getDate(val: string | Date) {
  const date = returnDate(val);

  return `${date.getDate()} ${month[date.getMonth()]} ${date.getFullYear()}`;
}

export function getTotalDays(startVal: string | Date, endVal: string | Date) {
  const startDate = returnDate(startVal);
  const endDate = returnDate(endVal);

  const totalDayValue = endDate.valueOf() - startDate.valueOf();

  const days = `${Math.ceil(totalDayValue / (1000 * 60 * 60 * 24)) + 1}`;

  return days;
}
