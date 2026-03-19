// TODO: Import the Pet model
const petsModel = require('../models/petModel.js');

// TODO: Implement each controller function.
// Each controller should:
//   - Parse any needed data from req.params or req.body
//   - Call the appropriate Pet model method
//   - Send the appropriate response with the correct status code

module.exports.createPet = (req, res) => {
  // Parse the name from req.body
  // If name is missing, send a 400 response with an error message
  // Otherwise, create the pet and send a 201 response
  const { petName } = req.body;
  if (!petName) {
    return res.status(400).send({ message: "Invalid Name" });
  }

  const newPet = petsModel.create(petName);
  res.send(newPet);
};

module.exports.listPets = (req, res) => {
  // Get all pets and send them
  const listPets = petsModel.list();
  res.send(listPets);
};

module.exports.getPet = (req, res) => {
  // Parse the id from req.params (remember to convert to a Number!)
  // If the pet is not found, send a 404 response with an error message
  // Otherwise, send the pet
  const { id } = req.params;
  const pet = petsModel.find(Number(id));

  if (!pet) {
    return res.status(404).send({
      message: `No pet with the id${id}`
    });
  }
  res.send(pet);
};

module.exports.updatePet = (req, res) => {
  // Parse the id from req.params and the name from req.body
  // If name is missing, send a 400 response
  // If the pet is not found, send a 404 response
  // Otherwise, send the updated pet
  const { id } = req.params;
  const { petName } = req.body;

  if (!petName) {
    return res.status(400).send({ message: "Invalid Name" });
  }

  const updatedPet = petsModel.update(Number(id), petName);

  if (!updatedPet) {
    return res.status(404).send({
      message: `No pet with the id ${id}`
    });
  }

  res.send(updatedPet);
};

module.exports.deletePet = (req, res) => {
  // Parse the id from req.params
  // If the pet is not found, send a 404 response
  // Otherwise, send the deleted pet
  const { id } = req.params;

  if (!id) {
    return res.status(404).send({ message: `No pet with the id ${id}` });
  }

  const deletedPet = petsModel.destroy(Number(id));
  res.send(deletedPet);
};
