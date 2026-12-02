import User from "../models/auth.model.js";
import contact from "../models/contact.model.js";

const getAdminAnalysis = async (req, res) => {
  try {
    const TotalUsers = await User.countDocuments();
    const TotalMessages = await contact.countDocuments();
    const TotalAdmins = await User.countDocuments({ role: "admin" });
    res.status(200).json({
      data: { TotalUsers, TotalMessages, TotalAdmins },
      message: "Analysis fetched successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Something went wrong" });
    console.log(error);
  }
};

export { getAdminAnalysis };
