
import React from "react";

const Card = ({ title, count, para, icon }) => {
  return (
    <div className="w-full rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
      
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100 text-neutral-800">
        {icon}
      </div>

      <div>
        <p className="text-sm font-medium text-neutral-500">
          {title}
        </p>

        <h2 className="mt-1 text-3xl font-bold text-neutral-900">
          {count}
        </h2>

        <p className="mt-1 text-xs text-neutral-400">
          {para}
        </p>
      </div>

    </div>
  );
};

export default Card;
