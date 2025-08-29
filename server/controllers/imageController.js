import axios from "axios";
import userModel from "../models/userModel.js";
import FormData from "form-data";

export const generateImage = async (req, res) => {
  try {
    const { prompt } = req.body; // ✅ only prompt comes from body

    if (!prompt) {
      return res.json({ success: false, message: "Prompt is required." });
    }

    // ✅ userId comes from auth middleware
    const user = await userModel.findById(req.userId);

    if (!user) {
      return res.json({ success: false, message: "User not found." });
    }

    if (user.creditBalance <= 0) {
      return res.json({
        success: false,
        message: "Insufficient credits. Please buy more credits to generate images.",
        creditBalance: user.creditBalance,
      });
    }

    // ✅ Send prompt to ClipDrop API
    const formData = new FormData();
    formData.append("prompt", prompt);

    const { data } = await axios.post(
      "https://clipdrop-api.co/text-to-image/v1",
      formData,
      {
        headers: {
          "x-api-key": process.env.CLIPDROP_API,
          ...formData.getHeaders(),
        },
        responseType: "arraybuffer", // return binary
      }
    );

    // ✅ Convert binary response to base64
    const base64Image = Buffer.from(data, "binary").toString("base64");
    const resultImage = `data:image/png;base64,${base64Image}`;

    // ✅ Deduct credit and save
    user.creditBalance -= 1;
    await user.save();

    return res.json({
      success: true,
      message: "Image generated",
      creditBalance: user.creditBalance,
      resultImage,
    });
  } catch (error) {
    console.error("❌ generateImage error:", error.message);
    return res.json({ success: false, message: error.message });
  }
};
