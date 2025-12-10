import React from "react";

function GradientText({ text, className }) {
  return (
    <div
      className={`bg-linear-to-br bg-clip-text text-transparent from-[#FEC01D] to-[#72FF56] inset-0 w-fit inline ${className} text-5xl font-semibold`}
    >
      {text}
    </div>
  );
}

export default GradientText;
