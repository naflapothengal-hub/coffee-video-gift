const video = document.getElementById("birthdayVideo");

if (video) {
  video.addEventListener("error", () => {
    console.error("The video could not be loaded. Make sure video.mp4 is beside index.html.");
  });
}
