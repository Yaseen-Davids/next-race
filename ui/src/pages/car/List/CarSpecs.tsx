import { FC } from "react";
import { Car } from "@/lib/api/cars";

const specs: { key: keyof Car; unit: string }[] = [
  { key: "hp", unit: "hp" },
  { key: "nm", unit: "nm" },
  { key: "kg", unit: "kg" },
];

type CarSpecsProps = {
  car: Car;
};

export const CarSpecs: FC<CarSpecsProps> = ({ car }) => {
  return (
    <div className="flex flex-row gap-3 px-3 text-xs text-gray-500">
      {specs.map(({ key, unit }) => (
        <p key={key}>
          <span className="font-semibold text-gray-800">
            {(car[key] as number) ?? "-"}
          </span>
          {unit}
        </p>
      ))}
    </div>
  );
};
