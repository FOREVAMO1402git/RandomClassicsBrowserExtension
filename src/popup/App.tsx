import { useState } from "react";
import Header from "../components/ui/Header";
import Footer from "../components/ui/Footer";
import InfoPopup from "../components/ui/InfoPopup";
import Player from "../components/ui/Player";

const App = () => {
  const [infoPopupIsOpen, setInfoPopupIsOpen] = useState(false);
  const handleInfoPopup = () => {
    setInfoPopupIsOpen(!infoPopupIsOpen);
  };
  return (
    <>
      <div className="bg-background border-accent flex max-h-fit w-fit max-w-prose min-w-140 flex-col rounded-sm border">
        <Header />
        <Player />
        <Footer handleInfoPopup={handleInfoPopup} />
      </div>
      {infoPopupIsOpen && <InfoPopup />}
    </>
  );
};

export default App;
