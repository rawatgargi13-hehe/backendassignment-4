
const { getDB } = require("../config/db");

const getUsersCollection = () => {
    return getDB().collection("users");
};

module.exports = { getUsersCollection };
