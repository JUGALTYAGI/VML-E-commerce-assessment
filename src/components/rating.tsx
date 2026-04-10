// src/components/Rating.tsx

import React from "react";

interface Props {
  rating: number;
}

// const Rating: React.FC<Props> = ({ rating }) => {
//   const stars = Math.round(rating);

//   return (
//     <div>
//       {[...Array(5)].map((_, index) => (
//         <span key={index}>{index < stars ? "⭐" : "☆"}</span>
//       ))}
//     </div>
//   );
// };

// export default React.memo(Rating);

// write rating comoponent with 5 stars and the rating number in brackets next to it

const Rating: React.FC<Props> = ({ rating }) => {
  const stars = Math.round(rating);

  return (
    <div>
      {[...Array(5)].map((_, index) => (
        <span key={index}>{index < stars ? "⭐" : "☆"}</span>
      ))}
      <span style={{ marginLeft: "8px" }}>({rating.toFixed(1)})</span>
    </div>
  );
};

export default React.memo(Rating);
