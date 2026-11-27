const words = [
  "APPLE",
  "GRAPE",
  "BREAD",
  "CHAIR",
  "PLANT",
  "SMILE",
  "TRAIN",
  "CLOUD",
  "MOUSE",
  "WATER",
  "BEACH",
  "HOUSE",
  "LIGHT",
  "MUSIC",
  "DREAM"
];

export function getRandomWord() {
  const randomIndex = Math.floor(Math.random() * words.length);
  return words[randomIndex];
}