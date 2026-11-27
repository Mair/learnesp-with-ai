// Prints the ESP32-WROOM-32E module from the videos (src/scenes/gpio/board.tsx) as an SVG,
// for the email banner. Built and run by make-images.mjs (esbuild → node).
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Wroom } from '../../../src/scenes/gpio/board';

process.stdout.write(renderToStaticMarkup(
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -10 380 500" width="380" height="500">
    <Wroom x={0} y={0} showNumbers={0} />
  </svg>,
));
