import { FC, useMemo, useState } from "react";
import {
  addDays,
  addWeeks,
  differenceInCalendarWeeks,
  format,
  isSameDay,
  isToday,
  startOfWeek,
} from "date-fns";
import { useCalendarEvents } from "../useCalendarEvents";
import { WeekToolbar } from "./WeekToolbar";
import { WeekDay } from "./WeekDay";

const relativeWeekLabels: { [offset: number]: string } = {
  [-1]: "Last week",
  0: "This week",
  1: "Next week",
};

type WeeklyCalendarProps = {
  setSelectedDate(newDate: Date): void;
  setSelectedEventId(id: string): void;
};

export const WeeklyCalendar: FC<WeeklyCalendarProps> = ({
  setSelectedDate,
  setSelectedEventId,
}) => {
  const [weekStart, setWeekStart] = useState<Date>(startOfWeek(new Date()));

  const { events, handleDrop } = useCalendarEvents(weekStart);

  const days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)),
    [weekStart]
  );

  const label = useMemo(() => {
    const offset = differenceInCalendarWeeks(weekStart, new Date());
    if (relativeWeekLabels[offset]) return relativeWeekLabels[offset];
    return `${format(days[0], "MMM d")} - ${format(days[6], "MMM d, yyyy")}`;
  }, [weekStart, days]);

  return (
    <div className="flex flex-col h-full">
      <WeekToolbar
        label={label}
        onPrev={() => setWeekStart(addWeeks(weekStart, -1))}
        onToday={() => setWeekStart(startOfWeek(new Date()))}
        onNext={() => setWeekStart(addWeeks(weekStart, 1))}
      />
      <div className="overflow-x-auto flex-1">
        <div className="grid grid-cols-7 min-w-[840px] h-full border rounded-md divide-x">
          {days.map((day) => (
            <div key={`week-day-${day.toISOString()}`} className="flex flex-col">
              <p
                className={`text-sm font-semibold text-center py-2 border-b ${
                  isToday(day) ? "text-red-600" : "text-gray-700"
                }`}
              >
                {format(day, "EEE d")}
              </p>
              <WeekDay
                day={day}
                events={events.filter((ev) => isSameDay(ev.start, day))}
                onSelectDate={setSelectedDate}
                onSelectEvent={setSelectedEventId}
                onDrop={handleDrop}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
