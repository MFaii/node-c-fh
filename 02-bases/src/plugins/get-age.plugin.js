const getAgePlugin = require("get-age");

const getAge = (birthdate) => {
  if (!birthdate) return new Error();
  return getAgePlugin(birthdate);
};

module.exports = {
  getAge,
};
