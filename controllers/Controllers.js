import studentModel from "../models/schema.js";

const getAllRecord = async (req, res) => {
  try {
    const data = await studentModel.find({});
    res.send(data);
  } catch (error) {
    console.log(error.message);
  }

  res.send("get all record");
};

const createNewRecord = async (req, res) => {
  try {
    const { name, age, city } = req.body;
    const data = await studentModel({
      name: name,
      age: age,
      city: city,
    });

    if (data) {
      await data.save();

      console.log("new record created");
    }
    res.send(data);
  } catch (error) {
    console.log("error.message", error);
  }
};

const readRecordById = async (req, res) => {
  try {
    const result = await studentModel.findById(req.params.id);
    res.send(result);
  } catch (error) {
    console.log(error.message);
  }
};

const updateRecordById = async (req, res) => {
  try {
    const result = await studentModel.findByIdAndUpdate(
      req.params.id,
      req.body
    );
    res.send(result);
  } catch (error) {
    console.log(error.message);
  }

  res.send("update record by id");
};

const deleteRecordById = async (req, res) => {
  try {
    const result = await studentModel.findByIdAndDelete(req.params.id);
    res.send(result);
  } catch (error) {
    console.log(error.message);
  }
};

export {
  getAllRecord,
  createNewRecord,
  readRecordById,
  updateRecordById,
  deleteRecordById,
};
