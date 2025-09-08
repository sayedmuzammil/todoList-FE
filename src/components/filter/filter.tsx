import React from 'react';
import type { Dispatch, SetStateAction } from 'react';

type PriorityLevel = 'LOW' | 'MEDIUM' | 'HIGH';

interface PriorityProps {
  value: PriorityLevel;
  onChange: Dispatch<SetStateAction<PriorityLevel>>;
}

const Priority: React.FC<PriorityProps> = ({ value, onChange }) => {
  return (
    <div className="h-12 bg-neutral-50 dark:bg-neutral-950 border border-neutral-800 rounded-2xl">
      <div className="flex flex-row gap-3 h-full">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as PriorityLevel)}
          className="w-full h-full px-3 text-black dark:text-white bg-transparent rounded-2xl focus:outline-none cursor-pointer"
        >
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
      </div>
    </div>
  );
};

export default Priority;
