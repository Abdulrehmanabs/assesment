import Image from "next/image";
import { items } from "../constants/features";

const Features = () => {
  return (
    <div className="relative bg-layer-02 pb-18">
      <div className=" absolute left-0 right-0 -top-9 max-w-[1544px] bg-white h-18 flex w-full mx-auto border border-layer-accent!">
        {items.map((item) => {
          return (
            <div
              key={item.title}
              className="flex gap-2 px-7 flex-1 items-center border-r border-layer-accent! last:border-r-0"
            >
              <Image
                src={item.flag}
                alt="flag icon"
                width={item.width}
                height={item.height}
              />
              <span className="whitespace-nowrap">{item.title}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Features;
