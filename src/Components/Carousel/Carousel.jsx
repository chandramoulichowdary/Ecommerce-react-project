import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Carousel() {
  const settings = {
    className: "",
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    autoplay: true,
    speed: 1000,
    
  };

  return (
    <div className="slider-container">
  <Slider {...settings}>
    <div>
      <img src="/img1.png" alt="Slide 1" height="400px" width="100%" style={{objectFit: "cover", objectPosition:"center",borderRadius: "10px"}}/>
    </div>
    <div>
      <img src="/img22.jpg" alt="Slide 2" height="400px" width="100%" style={{objectFit: "cover", objectPosition:"center",borderRadius: "10px"}} />
    </div>
    <div>
      <img src="/img3.jpg" alt="Slide 3" height="400px" width="100%" style={{objectFit: "cover", objectPosition:"center",borderRadius: "10px"}}/>
    </div>
    <div>
      <img src="/img4.png" alt="Slide 4"height="400px" width="100%" style={{objectFit: "cover", objectPosition:"center",borderRadius: "10px"}}/>
    </div>
  </Slider>
</div>

  );
}

export default Carousel;
