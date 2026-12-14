import { FC, useState } from "react";
import { CreateEventDialog } from "./Event/Create";
import { EventsCalendar } from "./Calendar";
import { WeeklyCalendar } from "./Weekly";
import { CarDialog } from "../car/CarDialog";
import { CalendarView, HomeHeader } from "./HomeHeader";

type HomeProps = {};

export const Home: FC<HomeProps> = ({}) => {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedEventId, setSelectedEventId] = useState<string>();
  const [addNewCar, toggleNewCar] = useState(false);
  const [view, setView] = useState<CalendarView>("month");

  return (
    <div className="h-[calc(100dvh_-_100px)] py-2 flex flex-col">
      {(selectedDate || selectedEventId) && (
        <CreateEventDialog
          date={selectedDate}
          eventId={selectedEventId}
          handleClose={() => {
            setSelectedDate(undefined);
            setSelectedEventId(undefined);
          }}
        />
      )}
      {addNewCar && <CarDialog handleClose={() => toggleNewCar(false)} />}
      <HomeHeader
        view={view}
        setView={setView}
        onNewCar={() => toggleNewCar(true)}
      />
      <div className="flex-1 min-h-0 w-full p-4 flex flex-col">
        <div className="flex-1 min-h-0">
          {view === "month" ? (
            <EventsCalendar
              setSelectedDate={setSelectedDate}
              setSelectedEventId={setSelectedEventId}
            />
          ) : (
            <WeeklyCalendar
              setSelectedDate={setSelectedDate}
              setSelectedEventId={setSelectedEventId}
            />
          )}
        </div>
      </div>
    </div>
  );
};
