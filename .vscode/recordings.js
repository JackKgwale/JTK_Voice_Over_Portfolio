/*
  YOUR RECORDINGS: this is the only file to edit when you add, remove or rename one.

  title      Name shown in the list
  about      One short line under the title
  language   "English" or "Sepedi" (the filter buttons are built from these)
  drive      The id of a Google Drive video, shared as "Anyone with the link".
             Next to a video file it is the backup if that file is missing
  video      OR a video file in your site, e.g. "media/reel.mp4"
  audio      A sound file in your site, e.g. "media/reel.mp3"
  poster     Optional picture shown before the video plays, e.g. "media/reel.webp"

  start      Optional: "listen" opens the sound first. Otherwise the video opens first
  peaks      Optional: the shape of the sound wave, 0 to 1. Leave it out for new
             recordings and a standard wave is drawn

  Every line except title, about and language is optional, but give each
  recording at least one of drive, video or audio. With both a video and an
  audio, visitors get a Watch / Listen switch.
*/
window.RECORDINGS = [
  { title: "Nedbank on Thobela FM", about: "Recorded at Joe Public", language: "Sepedi",
    video: "media/nedbank-thobela-fm.mp4", audio: "media/nedbank-thobela-fm.mp3", poster: "media/nedbank-thobela-fm.webp",
    start: "listen",
    peaks: [0.45,0.46,0.48,0.44,0.51,0.48,0.42,0.53,0.85,0.49,0.64,0.51,0.59,0.6,0.47,0.48,0.4,0.43,0.38,0.48,0.46,0.54,0.44,0.45,0.4,0.37,0.5,0.45,0.46,0.56,0.41,0.52,0.51,0.47,0.42,0.51,0.57,0.54,0.5,0.56,0.42,0.36,0.5,0.62,0.51,0.45,0.48,0.53,0.5,0.45,0.58,0.53,0.4,0.53,0.53,0.87,0.76,0.66,0.5,0.55,0.44,0.51,0.4,0.53,0.48,0.48,0.46,0.57,0.54,0.49,0.53,0.47,0.48,0.46,0.56,0.53,0.44,0.55,0.46,0.51,0.5,0.52,0.51,0.5,0.61,0.7,0.61,1.0,0.25,0.04] },
  { title: "Kalu Media commercial", about: "Commercial sample", language: "Sepedi",
    video: "media/kalu-media.mp4", audio: "media/kalu-media.mp3", poster: "media/kalu-media.webp",
    drive: "14qCT4QaZETUWU7ViwpbkkCXiesPioll3", start: "listen",
    peaks: [0.68,0.81,0.59,0.64,0.76,0.32,0.27,0.85,0.59,0.75,0.91,0.47,0.48,0.28,1.0,0.8,0.87,0.88,0.69,0.65,0.52,0.31,0.85,0.59,0.6,0.53,0.61,0.46,0.62,0.75,0.39,0.47,0.81,0.74,0.72,0.82,0.67,0.63,0.62,0.5,0.29,0.62,0.6,0.73,0.63,0.77,0.53,0.55,0.77,0.6,0.58,0.59,0.79,0.67,0.7,0.56,0.52,0.62,0.62,0.82,0.39,0.57,0.68,0.75,0.84,0.67,0.13,0.65,0.89,0.71,0.76,0.7,0.77,0.74,0.74,0.68,0.81,0.46,0.55,0.51,0.77,0.78,0.67,0.71,0.65,0.5,0.78,0.54,0.06,0.04] },
  { title: "Mphahlele FM spot 1", about: "Radio sample", language: "Sepedi",
    video: "media/mphahlele-fm-1.mp4", audio: "media/mphahlele-fm-1.mp3", poster: "media/mphahlele-fm-1.webp",
    drive: "1Facn-Z8JvSsmiWR88MCDEX7Ycz2Arf9b", start: "listen",
    peaks: [0.61,0.59,0.72,0.8,0.8,0.66,0.59,0.97,0.77,0.79,0.67,0.49,0.81,0.81,0.59,0.54,0.76,0.64,0.68,0.53,0.6,0.82,0.61,1.0,0.77,0.71,0.89,0.54,0.57,0.46,0.89,0.56,0.61,0.32,0.25,0.82,0.75,0.64,0.76,0.62,0.65,0.68,0.49,0.76,0.72,0.55,0.71,0.78,0.72,0.52,0.42,0.7,0.94,0.42,0.6,0.19,0.8,0.88,0.75,0.73,0.52,0.88,0.62,0.21,0.83,0.87,0.59,0.72,0.61,0.79,0.75,0.72,0.44,0.72,0.66,0.68,0.63,0.39,0.98,0.65,0.77,0.58,0.07,0.2,0.75,0.68,0.78,0.55,0.62,0.22] },
  { title: "Mphahlele FM spot 2", about: "Radio sample", language: "Sepedi",
    video: "media/mphahlele-fm-2.mp4", audio: "media/mphahlele-fm-2.mp3", poster: "media/mphahlele-fm-2.webp",
    drive: "1taXzh8V9ueNjQ6bo3k4FuwJxw1lYnmZm", start: "listen",
    peaks: [0.04,0.56,0.62,0.64,0.5,0.64,0.6,0.61,0.59,0.59,0.61,0.55,0.56,0.64,0.49,0.65,0.64,0.55,0.38,0.47,0.36,0.43,0.39,0.39,0.32,0.64,0.3,0.57,0.41,0.36,0.63,0.24,0.32,0.21,0.31,0.46,0.64,0.55,0.64,0.67,0.59,0.7,0.66,0.37,0.56,0.69,0.71,0.61,0.3,0.62,0.79,0.56,0.57,0.49,0.51,0.91,0.5,0.7,0.82,1.0,0.77,0.79,0.68,0.61,0.52,0.45,0.5,0.51,0.65,0.54,0.29,0.41,0.44,0.38,0.3,0.36,0.15,0.29,0.28,0.22,0.29,0.19,0.15,0.11,0.06,0.04,0.04,0.04,0.04,0.04] },
  { title: "Wild Impact narration", about: "Documentary narration", language: "English",
    video: "media/wild-impact.mp4", audio: "media/wild-impact.mp3", poster: "media/wild-impact.webp",
    drive: "1tVVpkhfVoAkTW0T4A2xafTuxpThyqTza",
    peaks: [0.44,0.63,0.89,1.0,0.59,0.73,0.71,0.61,0.85,0.84,0.7,0.52,0.42,0.54,0.78,0.78,0.38,0.89,0.63,0.5,0.51,0.44,0.43,0.72,0.8,0.75,0.78,0.52,0.49,0.26,0.44,0.45,0.44,0.42,0.92,0.77,0.54,0.45,0.69,0.81,0.42,0.57,0.83,0.42,0.44,0.33,0.78,0.75,0.4,0.66,0.59,0.66,0.84,0.76,0.56,0.51,0.4,0.46,0.44,0.42,0.43,0.38,0.34,0.96,0.62,0.69,0.94,0.58,0.61,0.7,0.63,0.65,0.67,0.7,0.55,0.32,0.22,0.32,0.92,0.67,0.72,0.06,0.04,0.04,0.04,0.04,0.04,0.04,0.04,0.04] },
  { title: "947 movie trailer", about: "Character voice", language: "English",
    video: "media/947-movie-trailer.mp4", audio: "media/947-movie-trailer.mp3", poster: "media/947-movie-trailer.webp",
    drive: "1GiMGdyYkFNYJAV32P-RCR8IU3pM9XxyY", start: "listen",
    peaks: [0.79,0.57,0.45,0.71,0.56,0.41,0.66,0.77,0.68,0.69,0.83,0.76,0.61,0.81,0.79,0.77,0.82,0.6,0.75,0.71,0.69,0.71,0.82,0.85,0.81,0.93,0.79,0.82,0.62,0.82,0.88,0.99,0.68,0.83,0.69,0.94,0.91,0.83,0.87,0.63,0.68,0.8,0.88,0.73,0.62,0.83,1.0,0.75,0.89,0.8,0.67,0.84,0.87,0.78,0.74,0.8,0.76,0.75,0.57,0.81,0.63,0.68,0.68,0.87,0.94,0.94,0.88,0.92,0.91,0.64,0.63,0.67,0.71,0.79,0.79,0.52,0.44,0.43,0.77,0.67,0.48,0.73,0.59,0.78,0.73,0.76,0.79,0.74,0.65,0.7] },
  { title: "Nedbank YES4Youth", about: "Narration for a Wild Impact video", language: "English",
    video: "media/nedbank-yes4youth.mp4", audio: "media/nedbank-yes4youth.mp3", poster: "media/nedbank-yes4youth.webp",
    drive: "15RJelBHD6_JwvJtXJUQH-k9rW36r93Al",
    peaks: [0.13,0.19,0.23,0.26,0.26,0.21,0.37,0.44,0.36,0.49,0.3,0.33,0.33,0.34,0.25,0.48,0.58,0.49,0.51,0.42,0.55,0.46,0.51,0.57,0.56,0.69,0.82,0.75,0.76,0.34,0.68,0.82,0.42,0.07,0.33,0.6,0.7,0.4,0.56,0.55,0.53,0.67,0.62,0.31,0.47,0.66,1.0,0.73,0.62,0.6,0.47,0.34,0.43,0.48,0.12,0.29,0.29,0.46,0.35,0.48,0.38,0.47,0.35,0.39,0.5,0.47,0.63,0.53,0.46,0.45,0.42,0.59,0.52,0.49,0.6,0.49,0.5,0.58,0.49,0.48,0.39,0.48,0.39,0.53,0.66,0.56,0.61,0.48,0.38,0.04] }
];
