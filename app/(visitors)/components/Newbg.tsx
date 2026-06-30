// import { Component } from "@/components/ui/etheral-shadow";

import { Component } from './etheral-shadow';

const DemoOne = () => {
  return (
    <div className="flex w-full h-screen justify-center items-center">
      <Component
        color="rgba(110, 110, 110, 1)"
        animation={{ scale: 70, speed: 25 }}
        noise={{ opacity: 0.5, scale: 1.0 }}
        sizing="fill"
      />
    </div>
  );
};

export { DemoOne };
