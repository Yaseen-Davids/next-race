import { FC } from "react";
import { Button } from "@/components/ui/button";

type WeekToolbarProps = {
  label: string;
  onPrev(): void;
  onToday(): void;
  onNext(): void;
};

export const WeekToolbar: FC<WeekToolbarProps> = ({
  label,
  onPrev,
  onToday,
  onNext,
}) => {
  return (
    <div className="flex flex-row items-center justify-between mb-4">
      <p className="text-xl font-bold text-gray-700">{label}</p>
      <div className="flex flex-row gap-2">
        <Button variant="outline" type="button" onClick={onPrev}>
          &#60;
        </Button>
        <Button variant="outline" type="button" onClick={onToday}>
          Today
        </Button>
        <Button variant="outline" type="button" onClick={onNext}>
          &#62;
        </Button>
      </div>
    </div>
  );
};
