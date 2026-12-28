export type Day = { value: string; weekday: string; date: string };

/* Fixed holidays in São Paulo as month-day, plus the studio's break from 20 December to 10 January. */
const holidays = ["1-25", "4-21", "5-1", "7-9", "9-7", "10-12", "11-2", "11-15", "11-20"];

function closed(day: Date) {
  const [month, date, weekday] = [day.getMonth() + 1, day.getDate(), day.getDay()];
  const summerBreak = (month === 12 && date >= 20) || (month === 1 && date <= 10);
  return weekday < 2 || weekday > 4 || summerBreak || holidays.includes(`${month}-${date}`);
}

/** The next nine visiting days (Tuesday to Thursday), starting in three days. Only call this in the browser, the built page does not know the date. */
export function nextDays(today = new Date()): Day[] {
  const days: Day[] = [];
  const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3);
  while (days.length < 9) {
    if (!closed(day)) {
      days.push({
        value: day.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
        weekday: day.toLocaleDateString("en-GB", { weekday: "long" }),
        date: day.toLocaleDateString("en-GB", { day: "numeric", month: "long" }),
      });
    }
    day.setDate(day.getDate() + 1);
  }
  return days;
}

export const times = [
  { value: "10:00", note: "Morning, when the light comes in low" },
  { value: "14:00", note: "The model bench is busy" },
  { value: "16:30", note: "Coffee and the last sun on the terrace" },
];
