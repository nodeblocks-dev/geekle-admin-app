import { useEffect, useRef } from "react";

export type ClearErrorsProps = {
  currentPage: string;
  onClear: () => void;
};

export function ClearErrors({ currentPage, onClear }: ClearErrorsProps) {
  const onClearRef = useRef(onClear);

  useEffect(() => {
    onClearRef.current();
  }, [currentPage]);

  return <></>;
}
