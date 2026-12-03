import { useState } from "react";
import {
  LOCATION_CARDS_SHOWN,
  LOCATION_CARDS_STEP,
} from "../../utils/constants";
import { locations } from "../../utils/content";
import LocationCard from "./LocationCard";
import CaretUp from "../Icons/CaretUp";

const MAX_INDEX = Math.max(locations.length - LOCATION_CARDS_SHOWN, 0);

const arrowButtonClasses =
  "bg-primary-700 not-disabled:hover:bg-primary-800 disabled:bg-grey-300 flex size-18 cursor-pointer place-content-center rounded-full transition-all duration-200 disabled:cursor-not-allowed max-2xl:size-17 max-xl:size-16 max-sm:size-15";

export default function ExploreMore() {
  const [currIndex, setCurrIndex] = useState<number>(0);

  const renderedLocations = locations.slice(
    currIndex,
    currIndex + LOCATION_CARDS_SHOWN,
  );

  const handleRightClick = () =>
    setCurrIndex((prev) => Math.min(prev + LOCATION_CARDS_STEP, MAX_INDEX));
  const handleLeftClick = () =>
    setCurrIndex((prev) => Math.max(prev - LOCATION_CARDS_STEP, 0));

  return (
    <section
      className="max-3xl:px-20 max-3xl:pb-56 px-24 pt-26 pb-62 max-2xl:px-14 max-2xl:pb-44 max-xl:px-10 max-xl:pb-36 max-lg:px-6 max-lg:py-24 max-sm:px-4"
      id="ExploreMore"
    >
      <div className="max-mdlg:max-w-lg m-auto max-w-389">
        <div className="flex items-end justify-between gap-y-33 max-sm:flex-wrap max-sm:gap-x-16 max-sm:gap-y-10">
          <div>
            <h2 className="tracking-6 max-3xl:text-[2.875rem] mb-4 text-[3.25rem] font-semibold max-2xl:text-[2.625rem] max-xl:text-[2.25rem] max-md:mb-3 max-sm:text-[2rem]">
              Explore more
            </h2>
            <p className="tracking-6 text-grey-700 max-3xl:text-[1.5rem] text-[1.75rem] font-light max-2xl:text-[1.375rem] max-xl:text-[1.25rem] max-md:text-lg max-sm:text-base">
              Let’s go on an adventure
            </p>
          </div>
          <div className="max-3xl:mb-1.5 max-3xl:gap-x-5 mb-2 flex gap-x-6 max-2xl:gap-x-4 max-xl:mb-0.5 max-sm:gap-x-3">
            <button
              className={arrowButtonClasses}
              aria-label="Show previous locations"
              onClick={handleLeftClick}
              disabled={currIndex === 0}
            >
              <CaretUp className="w-6 -rotate-90 fill-white" />
            </button>
            <button
              className={arrowButtonClasses}
              aria-label="Show more locations"
              onClick={handleRightClick}
              disabled={currIndex >= MAX_INDEX}
            >
              <CaretUp className="w-6 rotate-90 fill-white" />
            </button>
          </div>
        </div>
        <ul className="max-3xl:mt-31 max-3xl:gap-x-26 max-mdlg:grid-cols-1 mt-33 grid grid-cols-3 gap-x-29 gap-y-24 max-2xl:mt-24 max-2xl:gap-x-16 max-2xl:gap-y-20 max-xl:mt-20 max-xl:grid-cols-2 max-xl:gap-x-22 max-lg:gap-x-12 max-md:mt-16 max-sm:gap-y-16">
          {renderedLocations.map((location) => (
            <LocationCard location={location} key={location.id} />
          ))}
        </ul>
      </div>
    </section>
  );
}
