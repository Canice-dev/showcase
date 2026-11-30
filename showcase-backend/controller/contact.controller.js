import contact from "../models/contact.model.js";

const sendMessage = async (req, res) => {
  try {
    const { fullName, email, message } = req.body;

    const data = await contact.create({
      fullName,
      email,
      message,
    });

    console.log(data)
    res.status(201).json({ message: "Message Sent Successfuly", data });
  } catch (error) {
    console.log(error.message);
    res
      .statuse(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
 
};

 const getAllMessages = async (req, res) => {
    try {
      const data = await contact.find();
      res.status(200).json({
        message: "All messages loaded!",
        data: data,
      });
    } catch (error) {
      console.log(error.message);
      res
        .status(500)
        .json({ message: "internal server error", error: error.message });
    }
  };
export { sendMessage, getAllMessages};
