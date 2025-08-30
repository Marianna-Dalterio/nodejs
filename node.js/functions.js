function hobbies(hobbyOne, hobbyTwo, hobbyThree) {
    const hobbiesList = [hobbyOne, hobbyTwo, hobbyThree];
    return hobbiesList;
}

function name(firstName, lastName) {
    const fullName = {
        firstName,
        lastName
    }
    return fullName;
}


module.exports = {
    hobbies,
    name
};