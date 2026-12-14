import { FC } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRightIcon, CarIcon, PlusIcon } from "lucide-react";
import { useCarsApi } from "@/lib/api/cars";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type CalendarView = "month" | "week";

type HomeHeaderProps = {
  view: CalendarView;
  setView(view: CalendarView): void;
  onNewCar(): void;
};

export const HomeHeader: FC<HomeHeaderProps> = ({
  view,
  setView,
  onNewCar,
}) => {
  const navigate = useNavigate();

  const { data: cars } = useCarsApi.useAll();

  return (
    <div className="flex flex-col gap-4 px-4 pb-4 border-b sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Race calendar</h1>
        <p className="text-sm text-gray-500">
          Plan, move and track your upcoming races
        </p>
      </div>
      <div className="flex flex-row flex-wrap items-center gap-2">
        <Tabs
          value={view}
          onValueChange={(value) => setView(value as CalendarView)}
        >
          <TabsList>
            <TabsTrigger value="month">Month</TabsTrigger>
            <TabsTrigger value="week">Week</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="hidden sm:block h-6 w-px bg-gray-200 mx-1" />
        <Button
          variant="outline"
          className="group"
          onClick={() => navigate("/cars")}
        >
          <CarIcon className="w-4 h-4" />
          Cars
          <span className="rounded-full bg-gray-100 px-2 text-xs font-semibold text-gray-600">
            {cars?.length || 0}
          </span>
          <ArrowRightIcon className="w-4 h-4 transform transition-transform ease-in duration-200 group-hover:translate-x-1" />
        </Button>
        <Button
          className="bg-emerald-600 text-white hover:bg-emerald-700"
          onClick={onNewCar}
        >
          <PlusIcon className="w-4 h-4" />
          New car
        </Button>
      </div>
    </div>
  );
};
