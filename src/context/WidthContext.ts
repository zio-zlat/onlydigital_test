import { createContext } from "react";

interface IWidthContext {
  width: number;
}

const WidthContext = createContext<IWidthContext>({width: 0});

export default WidthContext