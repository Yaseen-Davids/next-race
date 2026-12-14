import { FC } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, PlusIcon, SearchIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type CarsHeaderProps = {
  count: number;
  search?: string;
  setSearch(search: string): void;
  onNewCar(): void;
};

export const CarsHeader: FC<CarsHeaderProps> = ({
  count,
  search,
  setSearch,
  onNewCar,
}) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-4 pb-4 border-b sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-1">
        <button
          type="button"
          className="flex flex-row items-center gap-1 text-sm text-gray-500 hover:text-gray-800 transition group w-fit"
          onClick={() => navigate("/")}
        >
          <ArrowLeft className="w-4 h-4 transform transition-transform ease-in duration-200 group-hover:-translate-x-1" />
          Home
        </button>
        <h1 className="flex flex-row items-center gap-2 text-2xl font-bold text-gray-800">
          Cars
          <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-sm font-semibold text-gray-600">
            {count}
          </span>
        </h1>
        <p className="text-sm text-gray-500">
          Your garage, specs and acceleration times
        </p>
      </div>
      <div className="flex flex-row items-center gap-2">
        <div className="relative w-full sm:w-64">
          <SearchIcon className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <Input
            value={search || ""}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search cars..."
            className="pl-9 pr-8"
          />
          {search && (
            <XIcon
              className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 cursor-pointer hover:text-gray-600"
              onClick={() => setSearch("")}
            />
          )}
        </div>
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
