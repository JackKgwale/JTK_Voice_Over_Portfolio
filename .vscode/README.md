# Jack Tee Kgwale, voice over portfolio

A plain HTML, CSS and JavaScript site. There is nothing to install or build: open `index.html`.

## Add or change a recording

Edit `recordings.js`, the only file you need. Each recording can use a Google Drive
video (shared as "Anyone with the link"), or your own files in a `media` folder:

```js
{ title: "Radio advert", about: "30 second spot", language: "English",
  video: "media/advert.mp4", audio: "media/advert.mp3", poster: "media/advert.webp" }
```

With both a video and an audio file, visitors get a Watch / Listen switch.
Nothing downloads until a visitor presses play.

## Publish on GitHub Pages

Replace the old files in the repository with these, commit and push to `main`.
File names are case-sensitive once online: `photo.JPG` and `photo.jpg` are different files.

## Contact form

Messages go through Formspree. The form address is in the `action` of the form in `index.html`.
