
import React from "react";
import { ClipboardList, Sparkles } from "lucide-react";

const NoTask = () => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-6 py-12 text-center">

      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-neutral-200 text-neutral-700">
        <ClipboardList size={30} />
      </div>

      <h3 className="text-xl font-semibold text-neutral-900">
        No tasks yet
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-neutral-500">
        Start by adding your first task and keep your day organized.
      </p>

      <div className="mt-5 flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-600">
        <Sparkles size={16} />
        Your next task is waiting
      </div>

    </div>
  );
};

export default NoTask;
