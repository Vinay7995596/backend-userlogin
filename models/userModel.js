const users = require("../data");

const verifyUser = (username, email, password) => {

    const user = users.find((user) => {
        return (
            user.username === username &&
            user.email === email &&
            user.password === password
        );
    });

    return user;
};

module.exports = { verifyUser };