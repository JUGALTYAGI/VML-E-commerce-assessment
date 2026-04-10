// src/components/PriceSort.tsx

import React from "react";

interface Props {
  onChange: (value: string) => void;
}

const PriceSort: React.FC<Props> = ({ onChange }) => {
  return (
    <select onChange={(e) => onChange(e.target.value)}>
      <option value="">Sort</option>
      <option value="low">Price: Low → High</option>
      <option value="high">Price: High → Low</option>
    </select>
  );
};

export default React.memo(PriceSort);
