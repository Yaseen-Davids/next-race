import { FC } from "react";
import { Car } from "@/lib/api/cars";

const times: (keyof Car)[] = ["0_100", "0_200", "0_300", "0_350", "0_400"];

type CarAccelerationProps = {
  car: Car;
};

export const CarAcceleration: FC<CarAccelerationProps> = ({ car }) => {
  return (
    <div className="grid grid-cols-5 gap-0.5 p-2">
      {times.map((key) => (
        <p
          key={key}
          className="flex flex-col items-center rounded bg-gray-50 py-0.5"
        >
          <span className="text-[10px] text-gray-400">
            {key.replace("_", "-")}
          </span>
          <span className="text-[11px] font-semibold text-gray-700">
            {car[key] ? `${car[key]}s` : "-"}
          </span>
        </p>
      ))}
    </div>
  );
};
