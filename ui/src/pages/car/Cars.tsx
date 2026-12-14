import { FC, useMemo, useState } from "react";
import { Car, useCarsApi } from "@/lib/api/cars";
import { CarDialog } from "./CarDialog";
import { CarsHeader } from "./List/CarsHeader";
import { CarCard } from "./List/CarCard";
import { CarsEmpty } from "./List/CarsEmpty";

type Props = {};

export const Cars: FC<Props> = () => {
  const [carId, setCarId] = useState<string | undefined>(undefined);
  const [toggleCarEdit, setToggleCarEdit] = useState<boolean>(false);
  const [search, setSearch] = useState<string | undefined>();

  const { data: cars } = useCarsApi.useAll();

  const filtered = useMemo(() => {
    const sorted = [...(cars || [])].sort((a, b) =>
      a.name.localeCompare(b.name),
    );

    if (!search) return sorted;

    const lower = search.toLowerCase();

    return sorted.filter((car) =>
      (Object.keys(car) as Array<keyof Car>).some((key) => {
        const value = car[key];
        return (
          value !== null &&
          value !== undefined &&
          String(value).toLowerCase().includes(lower)
        );
      }),
    );
  }, [search, cars]);

  return (
    <div className="p-4 flex flex-col gap-6">
      {(carId || toggleCarEdit) && (
        <CarDialog
          carId={carId}
          handleClose={() => {
            setCarId(undefined);
            setToggleCarEdit(false);
          }}
        />
      )}
      <CarsHeader
        count={cars?.length || 0}
        search={search}
        setSearch={setSearch}
        onNewCar={() => setToggleCarEdit(true)}
      />
      {filtered.length === 0 ? (
        <CarsEmpty search={search} />
      ) : (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
          {filtered.map((car) => (
            <CarCard
              key={`car-${car.id}`}
              car={car}
              onClick={() => setCarId(car.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
