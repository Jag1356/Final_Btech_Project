import React from "react";
import CountUp from "react-countup";

const AnimatedCounter = ({ target, suffix, title }) => {
  return (
    <div className="text-center">
      <h3 className="text-4xl font-bold text-purple-900">
        <CountUp
          start={0}
          end={target}
          duration={2}
          suffix={suffix}
          enableScrollSpy={true}  // animation triggers on scroll into view
          scrollSpyDelay={0}      // optional delay before animation starts on scroll
        />
      </h3>
      <p className="mt-2 text-lg font-semibold text-purple-700">{title}</p>
    </div>
  );
};

export default AnimatedCounter;
