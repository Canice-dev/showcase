import User from "../models/auth.model.js";

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res
      .status(200)
      .json({ data: users, message: "Users fetched successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message || "Something went wrong" });
    console.log(error);
  }
};

export { getAllUsers };
