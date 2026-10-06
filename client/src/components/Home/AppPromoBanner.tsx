import { assets } from "../../assets/assets";

const AppPromoBanner = () => {
  return (
    <section>
      <div className="border bg-green-950  rounded-2xl">
        <div className="flex items-center justify-between">
          {/*left*/}
          <div className="w-1/2 p-8 lg:-16 ">
            <h2 className="text-white/90 text-3xl  font-serif">Get fresh groceries in minutes</h2>
            <p className="text-white/70 text-sm my-2 lg:my-3">
              Download the JakaCart app for exclusive deals, real-time tracking, and the freshest selection deliverd
              right to your door.
            </p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start ">
              <button className="border rounded-xl w-28 h-12 px-2 text-green-950 font-semibold hover:bg-orange-100 bg-white">
                App Store
              </button>
              <button className="border border-white/20  rounded-xl hover:bg-white/20 transition-colors w-28 h-12 px-2 text-white font-semibold bg-white/10">
                Google Play
              </button>
            </div>
          </div>
          {/*right*/}

          <img src={assets.delivery_truck} alt="delivery truck" className="max-w-60 sm:max-w-120 xl:pr-10" />
        </div>
      </div>
    </section>
  );
};

export default AppPromoBanner;
