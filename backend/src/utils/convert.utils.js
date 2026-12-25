import { conversions } from "../data/conversions.js";
import currencyConverter from "./currency.utils.js";

const roundResult = (num) => {
  return Number(parseFloat(num).toFixed(6));
};




const convertTemperature = (value, fromUnit, toUnit) => {
  let celsius;

  if (fromUnit === "celsius") {
    celsius = value;
  } else if (fromUnit === "fahrenheit") {
    celsius = (value - 32) * (5 / 9);
  } else if (fromUnit === "kelvin") {
    celsius = value - 273.15;
  } else {
    throw new Error("Invalid temperature unit");
  }

  if (toUnit === "celsius") {
    return roundResult(celsius);
  } else if (toUnit === "fahrenheit") {
    return roundResult((celsius * 9) / 5 + 32);
  } else if (toUnit === "kelvin") {
    return roundResult(celsius + 273.15);
  } else {
    throw new Error("Invalid temperature unit");
  }
};




const convertNumberSystem = (value, fromUnit, toUnit) => {
  const baseMap = {
    decimal: 10,
    binary: 2,
    octal: 8,
    hexadecimal: 16,
  };


  const validPatterns = {
    decimal: /^[0-9]+$/,
    binary: /^[01]+$/,
    octal: /^[0-7]+$/,
    hexadecimal: /^[0-9a-fA-F]+$/,
  };

  const fromBase = baseMap[fromUnit];
  const toBase = baseMap[toUnit];

  if (fromBase === undefined || toBase === undefined) {
    throw new Error("Invalid number system unit");
  }

  const strValue = String(value).trim();


  if (strValue.startsWith("-")) {
    throw new Error("Negative numbers are not supported");
  }


  if (!validPatterns[fromUnit].test(strValue)) {
    throw new Error(`Invalid input "${strValue}" for ${fromUnit}`);
  }

  const prefixes = { 2: "0b", 8: "0o", 10: "", 16: "0x" };
  const decimalValue = BigInt(`${prefixes[fromBase]}${strValue}`);
  return decimalValue.toString(toBase).toUpperCase();
};





const convertFuelConsumption = (value, fromUnit, toUnit) => {
  let kmPerLiter;

  if (value < 0) {
    throw new Error("Value cannot be negative for fuel consumption");
  }


  if (fromUnit === "kilometer_per_liter") {
    kmPerLiter = value;
  } else if (fromUnit === "mile_per_gallon_us") {
    kmPerLiter = value * 0.425144;
  } else if (fromUnit === "mile_per_gallon_uk") {
    kmPerLiter = value * 0.354006;
  } else if (fromUnit === "liter_per_100km") {
    if (value === 0) throw new Error("Value cannot be 0 for L/100km");
    kmPerLiter = 100 / value;
  } else {
    throw new Error("Invalid fuel consumption unit");
  }


  if (toUnit === "kilometer_per_liter") {
    return roundResult(kmPerLiter);
  } else if (toUnit === "mile_per_gallon_us") {
    return roundResult(kmPerLiter / 0.425144);
  } else if (toUnit === "mile_per_gallon_uk") {
    return roundResult(kmPerLiter / 0.354006);
  } else if (toUnit === "liter_per_100km") {
    if (kmPerLiter === 0) throw new Error("Conversion not possible");
    return roundResult(100 / kmPerLiter);
  } else {
    throw new Error("Invalid fuel consumption unit");
  }
};




const convertByRatio = (category, value, fromUnit, toUnit) => {
  const categoryConversions = conversions[category];

  if (!categoryConversions) {
    throw new Error("Category not supported");
  }

  const fromFactor = categoryConversions[fromUnit];
  const toFactor = categoryConversions[toUnit];

  if (fromFactor === undefined || toFactor === undefined) {
    throw new Error("Invalid unit for selected category");
  }

  const baseValue = value * fromFactor;
  const result = baseValue / toFactor;

  return roundResult(result);
};




export const convertValue = async ({ category, value, fromUnit, toUnit }) => {
  if (value === null || value === undefined || (typeof value === "string" && !value.trim())) {
    throw new Error("Value is required");
  }
  if (typeof value !== "string" && typeof value !== "number") {
    throw new Error("Value must be a string or number");
  }

  if (!fromUnit) {
    throw new Error("From unit is required");
  }

  if (!toUnit) {
    throw new Error("To unit is required");
  }


  if (category === "currency") {
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue)) throw new Error("Value must be a valid number");
    if (numericValue < 0) throw new Error("Value cannot be negative");
    return await currencyConverter({ value: numericValue, fromUnit, toUnit });
  }


  if (category === "numberSystem") {
    return convertNumberSystem(String(value), fromUnit, toUnit);
  }


  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) {
    throw new Error("Value must be a valid number");
  }


  if (fromUnit === toUnit) {
    return roundResult(numericValue);
  }

  if (category === "temperature") {
    return convertTemperature(numericValue, fromUnit, toUnit);
  }

  if (category === "fuelConsumption") {
    return convertFuelConsumption(numericValue, fromUnit, toUnit);
  }


  return convertByRatio(category, numericValue, fromUnit, toUnit);
};
