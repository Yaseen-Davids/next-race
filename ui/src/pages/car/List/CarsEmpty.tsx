import { FC } from "react";
import { CarIcon } from "lucide-react";

type CarsEmptyProps = {
  search?: string;
};

export const CarsEmpty: FC<CarsEmptyProps> = ({ search }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
      <div className="rounded-full bg-gray-100 p-3">
        <CarIcon className="w-6 h-6 text-gray-400" />
      </div>
      <p className="font-semibold text-gray-700">No cars found</p>
      <p className="text-sm text-gray-500">
        {search
          ? `Nothing matches "${search}". Try a different search.`
          : "Add your first car to get started."}
      </p>
    </div>
  );
};
