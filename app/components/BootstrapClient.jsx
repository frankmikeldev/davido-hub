"use client";

import { useEffect } from "react";

export default function BootstrapClient() {
  useEffect(() => {
    // Import bootstrap dynamically so it never runs on the server
    import("bootstrap/dist/js/bootstrap.bundle.min.js").then((bootstrap) => {
      const carouselEl = document.querySelector("#heroCarousel");
      if (carouselEl) {
        new bootstrap.Carousel(carouselEl, {
          interval: 6000, // 6 sec auto-slide
          ride: "carousel",
        });
      }
    });
  }, []);

  return null;
}
