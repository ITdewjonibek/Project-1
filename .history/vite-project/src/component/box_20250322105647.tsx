import React from "react";

interface BoxProps {
  children?: React.ReactNode;
  men:string
}

export default function Box({ children,men}: BoxProps) {
  return (
  <div className="budget">{children}{men}</div>

  )
}
