# ☕ Coffee QR Video Website

The actual 1080×1920 portrait birthday video is included as `video.mp4`.

## Important fix
The video frame now uses `object-fit: contain`, so the entire portrait video is visible instead of being cropped.

## Test
Keep `index.html` and `video.mp4` in the same folder, then open `index.html` in Chrome or Edge.

If the video plays on the laptop, the same HTML/video setup will also work on a phone once the website is hosted online. On a phone, the browser may use its own full-screen video controls.

## If the video does not load
Make sure:
- `video.mp4` is in the same folder as `index.html`
- the filename is exactly `video.mp4`
- you are opening the extracted folder, not trying to run files from inside the ZIP

Next step: publish the folder to free web hosting and test the public link on a phone before making the QR.
