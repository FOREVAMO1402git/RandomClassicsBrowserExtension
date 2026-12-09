
// import { ListMusic } from "lucide-react";
import VolumeSlider from "./VolumeSlider";

const Footer = ({handleInfoPopup}: {handleInfoPopup: () => void}) => {
  return (
    <footer className="border-accent/20 flex items-center gap-4 border-t px-3 py-4">
      <div className="border-accent/20 flex grow flex-col cursor-pointer rounded-l-md border-r-2 px-1 py-2 text-xs transition-all duration-300 hover:bg-neutral-800" onClick={handleInfoPopup}>
        <p className="text-accent font-semibold">More Info</p>
        <p className="text-neutral-500 italic">
          Lorem ipsum dolor sit amet consectetur adipisicing...
        </p>
      </div>
      <VolumeSlider/>

      {/* <button type="button" aria-label="Open playlist" className="px-2 py-3">
        <ListMusic
          aria-hidden="true"
          focusable="false"
          className="text-neutral-500 transition-all duration-300 hover:text-neutral-400"
        />
      </button> */}
    </footer>
  );
};

export default Footer;
