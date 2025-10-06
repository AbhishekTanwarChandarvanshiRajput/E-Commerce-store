import React from "react";
import "react-alice-carousel/lib/alice-carousel.css";
import MainCarousel from "../../components/HomeCarousel/MainCarousel";
import HomeSectionCarousel from "../../components/HomeSectionCarousel/HomeSectionCarousel";
import { mens_kurta } from "../../../Data/mens_kurta";
export default function HomePages(){
    return(
        <div className="w-full max-w-full">
  <MainCarousel />


            <div className="space-y-10 py-20 flex flex-col justify-center px:5 lg:px-10">
                <HomeSectionCarousel data={mens_kurta} sectionName={"Men's Kurta"}/>
               <HomeSectionCarousel data={mens_kurta} sectionName={"Men's Shoes"}/>
                <HomeSectionCarousel data={mens_kurta} sectionName={"Men's shirt"}/>
                <HomeSectionCarousel data={mens_kurta} sectionName={"Women's Saree"}/>
                <HomeSectionCarousel data={mens_kurta} sectionName={"Women's Dress"}/>
                <HomeSectionCarousel data={mens_kurta}/>
            </div>
        </div>
    )
}