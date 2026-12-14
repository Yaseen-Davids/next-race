import { FC, useState } from "react";
import { CalendarEvent } from "../useCalendarEvents";
import { WeekEvent } from "./WeekEvent";

type WeekDayProps = {
  day: Date;
  events: CalendarEvent[];
  onSelectDate(date: Date): void;
  onSelectEvent(id: string): void;
  onDrop(eventId: string, date: Date): void;
};

export const WeekDay: FC<WeekDayProps> = ({
  day,
  events,
  onSelectDate,
  onSelectEvent,
  onDrop,
}) => {
  const [isOver, setIsOver] = useState(false);

  return (
    <div
      onClick={() => onSelectDate(day)}
      onDragOver={(e) => {
        e.preventDefault();
        setIsOver(true);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setIsOver(false);
        }
      }}
      onDrop={(e) => {
        e.preventDefault();
        setIsOver(false);
        const eventId = e.dataTransfer.getData("text/plain");
        const event = events.find((ev) => ev.id === eventId);
        if (eventId && !event) onDrop(eventId, day);
      }}
      className={`flex flex-1 flex-col gap-2 p-2 min-h-[200px] overflow-y-auto cursor-pointer transition-colors ${
        isOver ? "bg-gray-100" : "hover:bg-gray-50"
      }`}
    >
      {events.map((event) => (
        <WeekEvent
          key={`week-event-${event.id}`}
          event={event}
          onSelect={onSelectEvent}
        />
      ))}
    </div>
  );
};
