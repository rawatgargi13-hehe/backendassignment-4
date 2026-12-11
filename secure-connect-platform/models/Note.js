
const { getDB } = require("../config/db");

const getNotesCollection = () => {
    return getDB().collection("notes");
};

module.exports = { getNotesCollection };
