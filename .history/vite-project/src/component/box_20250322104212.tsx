import React from "react";

interface BoxProps {
  children?: React.ReactNode; // `children` propsni qabul qiladi
}

export default function Box({ children }: BoxProps) {
  return <div className="box">{children}</div>;
}
