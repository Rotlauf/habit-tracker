import { useState } from "react";

export const useModal = (initialOpen = false) => {
  const [open, setOpen] = useState(initialOpen);
  return { open, setOpen };
};
