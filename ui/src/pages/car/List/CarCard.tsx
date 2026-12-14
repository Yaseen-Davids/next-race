import { FC } from "react";
import { ChevronRightIcon } from "lucide-react";
import { Car } from "@/lib/api/cars";
import { Card } from "@/components/ui/card";
import { CarSpecs } from "./CarSpecs";
import { CarAcceleration } from "./CarAcceleration";

type CarCardProps = {
  car: Car;
  onClick(): void;
};

export const CarCard: FC<CarCardProps> = ({ car, onClick }) => {
  return (
    <Card
      onClick={onClick}
      className="group cursor-pointer overflow-hidden rounded-lg shadow-sm transition hover:shadow-md hover:border-gray-300"
    >
      <div className="flex flex-row items-center justify-between gap-2 px-3 pt-2.5 pb-1">
        <div className="flex flex-row items-center gap-2 min-w-0">
          <p
            className="text-sm font-semibold text-gray-800 truncate"
            title={car.name}
          >
            {car.name}
          </p>
          {car.class && (
            <span className="shrink-0 rounded-full bg-cyan-100 px-1.5 text-[10px] font-medium text-cyan-800">
              {car.class}
            </span>
          )}
        </div>
        <ChevronRightIcon className="w-4 h-4 shrink-0 text-gray-300 transition group-hover:text-gray-500 group-hover:translate-x-0.5" />
      </div>
      <CarSpecs car={car} />
      <CarAcceleration car={car} />
    </Card>
  );
};
