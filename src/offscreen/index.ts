const audio = document.querySelector<HTMLAudioElement>("#audio")!;



chrome.runtime.onMessage.addListener(async (message ) => {
  const newSrc = await chrome.runtime.getURL(message?.src?.replace("./", ""));
  if (message.type === "PLAY") {
    audio.src = newSrc;
    await audio
      .play()
      .then(() => console.log("Audio is playing"))
      .catch(error => console.error("Error playing audio:", error));
  }
});
