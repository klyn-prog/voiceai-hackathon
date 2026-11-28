"use client";

import { useState } from "react";
import { Celebration } from "@/components/ds/celebration";

export function CelebrateOnce({ message }: { message: string }) {
  const [show, setShow] = useState(true);
  return show ? <Celebration message={message} onDone={() => setShow(false)} /> : null;
}
