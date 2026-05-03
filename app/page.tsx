'use client';

import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    posthog: any;
  }
}

export default function LandingPage() {
  return (
    <div className="iframe-container h-screen w-full">
      <iframe
        id="preview-iframe"
        src="https://019ddf8a-52b3-7c88-95a5-66e59f7114b9.arena.site/?embed=true"
        sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-orientation-lock allow-pointer-lock allow-presentation allow-popups allow-popups-to-escape-sandbox allow-downloads allow-top-navigation-by-user-activation"
        allow="
          accelerometer;
          autoplay;
          camera;
          encrypted-media;
          fullscreen;
          geolocation;
          gyroscope;
          microphone;
          midi;
          clipboard-read;
          clipboard-write;
          usb;
          vr;
          xr-spatial-tracking;
          screen-wake-lock;
          magnetometer;
          ambient-light-sensor;
          battery;
          gamepad;
          picture-in-picture;
          display-capture;
          bluetooth;
        "
        referrerPolicy="origin-when-cross-origin"
        className="w-full h-full border-none"
      ></iframe>
    </div>
  );
}
