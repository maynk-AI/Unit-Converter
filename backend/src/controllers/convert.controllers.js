import { convertValue } from "../utils/convert.utils.js";

export const convertUnits = async (req, res) => {
  try {
    const { category, value, fromUnit, toUnit } = req.body;

    const result = await convertValue({ category, value, fromUnit, toUnit });

    res.status(200).json({
      success: true,
      result,
    });

  } catch (error) {
    res.status(error.statusCode || 400).json({
      success: false,
      message: error.message,
    });
  }
};
