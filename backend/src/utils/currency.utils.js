import axios from "axios";

const currencyConverter = async ({ value, toUnit, fromUnit }) => {
  if (value === "" || value === null || value === undefined) {
    throw new Error("Value is required");
  }

  if (!toUnit) {
    throw new Error("toUnit is required");
  }

  if (!fromUnit) {
    throw new Error("fromUnit is required");
  }

  const numericValue = Number(value);

  if (Number.isNaN(numericValue)) {
    throw new Error("Value should be in numbers");
  }

  if (fromUnit === toUnit) {
    return numericValue;
  }

  try {
    const response = await axios.get(
      `${process.env.CURRENCY_API_URL || "https://api.frankfurter.dev/v1/latest"}?base=${encodeURIComponent(fromUnit)}&symbols=${encodeURIComponent(toUnit)}`,
      { timeout: 5000 }
    );

    const rate = response.data?.rates?.[toUnit];

    if (rate === undefined) {
      throw new Error("Unable to fetch currency conversion");
    }

    const convertedValue = Number((numericValue * rate).toFixed(3));

    return convertedValue;
  } catch {
    throw Object.assign(new Error("Currency service unavailable"), { statusCode: 503 });
  }
};

export default currencyConverter;
