import React from 'react';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import { MainCarouselData } from '../../pages/HomePages/MainCarouselData';

const MainCarousel = () => {
    const items = MainCarouselData.map((item, index) => (
        <img
            key={index}
            className="cursor-pointer w-full h-[450px] object-cover object-top"
            role="presentation"
            src={item.image}
            alt=""
        />
    ));

    return (
        <div className="max-w-full">
            <AliceCarousel
                mouseTracking
                items={items}
                disableButtonsControls
                autoPlay
                infinite
                autoPlayInterval={1000}
                
                
            />

        </div>
    );
};

export default MainCarousel;
 