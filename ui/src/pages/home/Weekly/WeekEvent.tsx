import { FC } from "react";
import { statusColor } from "../Calendar";
import { CalendarEvent } from "../useCalendarEvents";

type WeekEventProps = {
  event: CalendarEvent;
  onSelect(id: string): void;
};

export const WeekEvent: FC<WeekEventProps> = ({ event, onSelect }) => {
  const draggable = event.status !== "done";

  return (
    <div
      title={event.name}
      draggable={draggable}
      onDragStart={(e) => e.dataTransfer.setData("text/plain", event.id)}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(event.id);
      }}
      className={`flex flex-col gap-1 px-2 py-1.5 text-xs rounded border-l-4 border-current shadow-sm ${
        statusColor[event.status]
      } ${draggable ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"}`}
    >
      <div className="flex flex-row items-center gap-2 opacity-80">
        <img
          src={`logos/${event.type}.png`}
          alt={event.type}
          className="w-4 h-4"
        />
        <span className="capitalize">{event.status}</span>
      </div>
      <p className="font-semibold text-gray-800 break-words">{event.name}</p>
    </div>
  );
};
