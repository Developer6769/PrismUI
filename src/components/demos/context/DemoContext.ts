import { createContext } from "react";
import type { DemoContextValue } from "./DemoContextValue";

export const DemoContext = createContext<DemoContextValue>({ step: 0, playing: false, variation: "Default" });
