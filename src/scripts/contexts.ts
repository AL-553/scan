import { createContext } from "react";
import { IFormInputsContextObject } from "../types";

const FIRefsObjectContext = createContext<IFormInputsContextObject | null>(null);

export { FIRefsObjectContext }