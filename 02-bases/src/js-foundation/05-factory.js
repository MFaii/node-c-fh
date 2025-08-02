/* const { createId } = require("../plugins/get-id.plugin");
const { getAge } = require("../plugins/get-age.plugin"); */

// const { getAge, createId } = require("../plugins");

const buildMakePerson = ({ createId, getAge }) => {
  return ({ name, birthdate }) => {
    return {
      id: createId(),
      name,
      birthdate,
      age: getAge(birthdate),
    };
  };
};

/* const obj = {
  name: "John",
  birthdate: "2001-03-15",
};

const john = buildPerson(obj); */

module.exports = {
  buildMakePerson,
};
