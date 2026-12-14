import { useMemo } from "react";
import { format } from "date-fns";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useEventsApi, useEventsByUser } from "@/lib/api/events";

export interface CalendarEvent {
  id: string;
  name: string;
  start: Date;
  end: Date;
  status: string;
  type: string;
}

export const useCalendarEvents = (date?: Date) => {
  const queryClient = useQueryClient();

  const { data } = useEventsByUser(format(date || new Date(), "yyyy-MM-dd"));

  const events = useMemo<CalendarEvent[]>(
    () =>
      (data || []).map((d) => ({
        id: d.event_id,
        name: d.race_title,
        start: new Date(d.event_date),
        end: new Date(d.event_date),
        status: d.event_status,
        type: d.event_type,
      })),
    [data]
  );

  const { mutateAsync: upsertEvent } = useEventsApi.useUpdate();

  const handleDrop = async (eventId: string, newDate: Date) => {
    await upsertEvent({
      id: eventId,
      data: { date: format(newDate, "yyyy-MM-dd") },
    });
    queryClient.invalidateQueries({
      queryKey: ["events"],
    });
    toast.success("Event successfully moved!");
  };

  return { events, handleDrop };
};
