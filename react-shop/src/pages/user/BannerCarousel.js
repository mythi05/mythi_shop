import React from "react";
import { Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const BannerCarousel = () => {
  return (
    <Carousel
      fade
      interval={3000}  // thời gian mỗi slide 3 giây
      pause={false}    // hover không dừng
      className="mb-5 rounded-4 shadow-sm"
    >
      <Carousel.Item style={{ minHeight: "250px" }}>
        <img
          className="d-block w-100"
          src="/banners/banner1.png"
          alt="Banner 1"
          style={{ height: "100%", objectFit: "cover" }}
        />
      </Carousel.Item>
      <Carousel.Item style={{ minHeight: "250px" }}>
        <img
          className="d-block w-100"
          src="/banners/banner2.jpg"
          alt="Banner 2"
          style={{ height: "100%", objectFit: "cover" }}
        />
      </Carousel.Item>
      <Carousel.Item style={{ minHeight: "250px" }}>
        <img
          className="d-block w-100"
          src="/banners/banner3.jpg"
          alt="Banner 3"
          style={{ height: "100%", objectFit: "cover" }}
        />
      </Carousel.Item>
    </Carousel>
  );
};

export default BannerCarousel;
