import { FaMicrosoft, FaAmazon, FaApple,  FaGoogle } from "react-icons/fa";
//import { SiTribler } from "react-icons/si"; // TRIBIFY ka icon available nahi hai, is liye placeholder use kar sakte ho

const brands = [
  { name: "TRIBIFY", icon: <FaAmazon size={40} /> },
  { name: "MICROSOFT", icon: <FaMicrosoft size={40} /> },
  { name: "AMAZON", icon: <FaAmazon size={40} /> },
  { name: "APPLE", icon: <FaApple size={40} /> },
  { name: "META", icon: <FaApple size={40} /> },
  { name: "GOOGLE", icon: <FaGoogle size={40} /> },
  { name: "MICROSOFT", icon: <FaMicrosoft size={40} /> },
];

export default function Brands() {
  return (
    <div className="second py-5">
      <div className="container">
        <h3 className="text-center mb-5 px-3">
          From Startups To Enterprises, Our Trusted Partners
        </h3>

        <div className="brands-section py-5 bg-black">
          <div className="container">
            <h2 className="text-center text-white mb-5">OUR TRUSTED BRANDS</h2>
            <div className="brand-slider-wrapper overflow-hidden">
              <div className="slide-track d-flex">
                {brands.map((brand, index) => (
                  <div key={index} className="brand flex-shrink-0 px-4 text-center text-white">
                    <div className="icon mb-2">{brand.icon}</div>
                    <p className="brand-name m-0">{brand.name}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* Green Line at the end */}
            <div className="green-line mt-5"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
