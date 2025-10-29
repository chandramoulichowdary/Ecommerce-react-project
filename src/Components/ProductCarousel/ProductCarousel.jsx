import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// ✅ Custom arrow components
function SampleNextArrow({ onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        right: "10px",
        zIndex: 2,
        position: "absolute",
        top: "50%",
        transform: "translateY(-50%)",
        cursor: "pointer",
        fontSize: "30px",
        color: "#ff4d4d",
      }}
    >
      ➡️
    </div>
  );
}

function SamplePrevArrow({ onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        left: "10px",
        zIndex: 2,
        position: "absolute",
        top: "50%",
        transform: "translateY(-50%)",
        cursor: "pointer",
        fontSize: "30px",
        color: "#ff4d4d",
      }}
    >
      ⬅️
    </div>
  );
}

function ProductCarousel({ images }) {
  // ✅ Step 1: Check if images exist
  if (!images || !Array.isArray(images) || images.length === 0) {
    return (
      <div className="text-center mt-3">
        <p>No images available</p>
      </div>
    );
  }

  // ✅ Step 2: Slick carousel settings
  const settings = {
    dots: true,
    lazyLoad: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
  };

  // ✅ Step 3: Render safely
  return (
    <div className="slider-container w-75 mx-auto">
      <Slider {...settings}>
        {images.map((img, i) => (
          <div key={i} className="d-flex justify-content-center">
            <img
              src={img}
              width="300"
              height="250"
              alt={`product-${i}`}
              style={{ objectFit: "cover", borderRadius: "10px" }}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default ProductCarousel;
