import { useState } from "react";

export const useModal = (initialOpen: boolean = false) => {
  const [open, setOpen] = useState<boolean>(initialOpen);
  return { open, setOpen };
};
