import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "UI/UX Design",
          "Frontend Developer",
          "Backend Developer",
          "Mobile Developer",
          "Full-Stack Developer",
          "Open Source Contributor",
        ],

        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
