import React, { useEffect, useRef } from 'react';
import Swiper from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import './SwiperComponent.css';

const SwiperComponent = ({ data }) => {
  const swiperRef = useRef(null);
  const swiperInstanceRef = useRef(null);
  let slideLength = data.length;

  useEffect(() => {
    if (swiperInstanceRef.current) {
      swiperInstanceRef.current.destroy(true, true);
    }

    swiperInstanceRef.current = new Swiper(swiperRef.current, {
      // slidesPerView: 3,
      slidesPerView: 2,
      loop: true,  // Enable infinite loop
      centeredSlides: true,  // Start with the slide centered
      centerInsufficientSlides: true, // Центрировать даже если слайдов мало
      spaceBetween: 24, 
    });

    return () => {
      if (swiperInstanceRef.current) {
        swiperInstanceRef.current.destroy(true, true);
      }
    };
  }, [slideLength]);

  // Custom navigation handlers
  const handleNextClick = () => {
    if (swiperInstanceRef.current) {
      swiperInstanceRef.current.slideNext();
    }
  };

  const handlePrevClick = () => {
    if (swiperInstanceRef.current) {
      swiperInstanceRef.current.slidePrev();
    }
  };

  return (
    <div className='swiper customSwiper' ref={swiperRef}>
      <div className="swiper-wrapper customSwiperWrapper">
        {data.map((item) => (
          <div key={item.id} className="swiper-slide customSwiperSlide">
            <img src={item.image} alt="collection" />
          </div>
        ))}
      </div>

      <div className='swiper-button-next customSwiperButtonNext' onClick={handleNextClick}> </div>

      <div className='swiper-button-prev customSwiperButtonPrev' onClick={handlePrevClick}></div>
    </div>
  );
};

export default SwiperComponent;
