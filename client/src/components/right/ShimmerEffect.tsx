import React from "react";

const ShimmerEffect: React.FC = () => (
  <div className="absolute inset-0 rounded-3xl overflow-hidden">
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -translate-x-full group-hover:translate-x-full transition-all duration-1000"></div>
  </div>
);

export default ShimmerEffect;
