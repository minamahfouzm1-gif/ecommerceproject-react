import FeaturedProducts from "./_components/FeaturedProducts/FeaturedProducts";
import Slider from "./_components/Slider/Slider";
import imag1 from "../assets/images/hero-image-1.png";
import imag2 from "../assets/images/hero-image-2.png";
import imag3 from "../assets/images/hero-image-3.png";
import ShopCategory from "./_components/ShopCategory/ShopCategory";
import TwoBorders from "./_components/TwoBorders/TwoBorders";
import NewLetter from "./_components/NewLetter/NewLetter";

export default function Home() {
  return (
    <>
      <Slider listOfImages={[imag1.src, imag2.src, imag3.src]} />
      <ShopCategory />
      <TwoBorders />
      <FeaturedProducts />
      <NewLetter />
    </>
  );
}
