import { X } from "lucide-react";

const Header = () => {
  return (
    <header className="border-b-accent/20 flex justify-between border-b px-4 pt-4 pb-2">
      {/* LOGO/NAME SECTION */}
      <div className="flex items-center justify-between gap-4">
        <span className="text-accent font-playfair text-4xl">L</span>
        <div className="flex flex-col">
          <h1 className="text-light-accent font-playfair text-xl font-medium">
            Random Classics
          </h1>
          <p className="font-inter text-accent/60 text-xs tracking-wide">
            DISCOVER. LISTEN. ENJOY.
          </p>
        </div>
      </div>

      {/* MODAL CONTROLS SECTION */}
      {/* <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          className="text-light-accent h-fit w-fit rounded-full p-2 transition-all duration-200 hover:bg-gray-100/15"
        >
          <Ellipsis />
          <span className="sr-only">Open menu</span>
        </button>
        <div className="border-accent/20 h-8 border-l-2" />
        <button
          type="button"
          className="text-light-accent h-fit w-fit rounded-full p-2 transition-all duration-200 hover:bg-gray-100/15"
        >
          <X />
          <span className="sr-only">Close Random Classics Popup</span>
        </button>
        </div> */}
      <button
        type="button"
        className="text-light-accent h-fit w-fit rounded-full p-2 transition-all duration-200 hover:bg-gray-100/15"
      >
        <X />
        <span className="sr-only">Close Random Classics Popup</span>
      </button>
    </header>
  );
};

export default Header;
