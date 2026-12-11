"use client";

import { useCallback, useState } from "react";
import { Backdrop } from "./Backdrop";
import { ShaderBackdrop } from "./ShaderBackdrop";

// Curvas de nivel con shader; si el navegador no tiene WebGL2, la trama estática.
export function Background() {
  const [ok, setOk] = useState(true);
  const fail = useCallback(() => setOk(false), []);
  return ok ? <ShaderBackdrop onFail={fail} /> : <Backdrop />;
}
