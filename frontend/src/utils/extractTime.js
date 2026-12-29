// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ extractTime.js

/**
 * Format a timestamp as hours and minutes.
 * @param {string} dataString The timestamp to format.
 * @returns {string} The formatted time.
 */
export const extractTime = (dataString) => {
  const date = new Date(dataString);
  const hours = padZero(date.getHours());
  const minutes = padZero(date.getMinutes());
  return `${hours}:${minutes}`;
};

/**
 * Pad a number with a leading zero when needed.
 * @param {number} number The number to pad.
 * @returns {string} The padded number.
 */
const padZero = (number) => {
  return number.toString().padStart(2, "0");
};
