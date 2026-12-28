// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ extractTime.js

/**
 *
 * @param {*} dataString
 * @returns
 */
export const extractTime = (dataString) => {
  const date = new Date(dataString);
  const hours = padZero(date.getHours());
  const minutes = padZero(date.getMinutes());
  return `${hours}:${minutes}`;
};

/**
 *
 * @param {*} number
 * @returns
 */
const padZero = (number) => {
  return number.toString().padStart(2, "0");
};
