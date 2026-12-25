import { useCallback, useEffect, useState } from "react";
import categories from "./data/categories";
import {
  Zap,
  Gauge,
  Weight,
  Droplet,
  Ruler,
  Clock,
  Maximize2,
  Thermometer,
  Activity,
  Binary,
  Calculator,
  ArrowLeftRight,
  CurrencyIcon,
  RotateCw,
  HardDrive,
  Beaker,
  Cable,
  Flame,
  Dumbbell,
  Fuel,
} from "lucide-react";
import cardColors from "./utils/cardColors";
import cardHoverColors from "./utils/cardHoverColors";
import IconColors from "./utils/IconColors";
import cardIsActiveColors from "./utils/cardIsActiveColors";
import Footer from "./components/footer";
import { axiosInstance } from "./lib/axios";

const Homepage = () => {
  const [selectedCategory, setSelectedCategory] = useState(categories[0].id);

  const currentCategory = categories.find(
    (category) => category.id === selectedCategory,
  );
  const [result, setResult] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [fromUnit, setFromUnit] = useState(currentCategory.defaultFrom);
  const [toUnit, setToUnit] = useState(currentCategory.defaultTo);

  const icons = {
    power: Zap,
    speed: Gauge,
    weight: Weight,
    volume: Droplet,
    length: Ruler,
    time: Clock,
    area: Maximize2,
    temperature: Thermometer,
    pressure: Activity,
    numberSystem: Binary,
    currency: CurrencyIcon,
    angle: RotateCw,
    bitsBytes: HardDrive,
    density: Beaker,
    electricCurrent: Cable,
    energy: Flame,
    force: Dumbbell,
    fuelConsumption: Fuel,
  };

  const handleConvert = useCallback(async () => {
    if (inputValue === "") {
      setResult("");
      return;
    }

    try {
      const response = await axiosInstance.post("/convert", {
        category: currentCategory.id,
        value: inputValue,
        fromUnit,
        toUnit,
      });

      setResult(response.data.result);
    } catch (error) {
      setResult(error.response?.data?.message || "Error");
    }
  }, [inputValue, currentCategory, fromUnit, toUnit]);

  useEffect(() => {
    if (!currentCategory) return;
    const timeoutId = window.setTimeout(handleConvert, 0);
    return () => window.clearTimeout(timeoutId);
  }, [handleConvert, currentCategory]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          { }
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2 tracking-widest">
              ScaleSync
            </h1>
            <h2 className="text-gray-500 text-[13px] tracking-wide">
              Real-time unit converter
            </h2>
          </div>

          { }
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {categories.map((category) => {
              const Icon = icons[category.type];
              const isActive = selectedCategory === category.id;

              return (
                <div
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setFromUnit(category.defaultFrom);
                    setToUnit(category.defaultTo);
                    setResult("");
                  }}
                  className={`
                    ${cardColors[category.id] || "bg-white"}
                    ${cardHoverColors[category.id] || "hover:bg-gray-100"}
                    flex flex-col min-h-[11rem] h-full
                    cursor-pointer group rounded-xl p-5
                    transition-all duration-300 ease-out
                    shadow-sm hover:shadow-lg hover:-translate-y-1
                    border-2 border-transparent hover:border-gray-300
                    ${
                      isActive
                        ? `shadow-xl ring-2 ring-black ${cardIsActiveColors[category.id]}`
                        : ""
                    }
                  `}
                >
                  <div className="flex flex-col items-center justify-center text-center h-full">
                    <div className="mb-3 flex items-center justify-center min-h-[3rem]">
                      {Icon && (
                        <Icon
                          className={`${
                            IconColors[category.id] || "text-gray-800"
                          } h-10 w-10 transition-transform duration-300 group-hover:scale-110`}
                        />
                      )}
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1 line-clamp-1 w-full">
                      {category.name}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-2 w-full">
                      {category.previewText}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          { }
          <div className="mt-15 w-full max-w-6xl mx-auto bg-white rounded-3xl shadow-lg border border-gray-300 p-6 md:p-6 overflow-auto transition-all duration-300 hover:shadow-xl">
            <div className="rounded-xl border-l-[5px] border-indigo-500 bg-gray-50 md:p-6 overflow-hidden">
              { }
              <div className="flex items-center">
                <div className="h-14 w-14 rounded-xl bg-indigo-100 flex items-center justify-center transition-transform duration-300 hover:scale-105">
                  <Calculator className="size-10 text-indigo-600" />
                </div>
                <div className="pl-3">
                  <h3 className="text-2xl font-bold text-gray-900">
                    Unit Conversion
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    Select a category above, enter a value, and convert between
                    units.
                  </p>
                </div>
              </div>

              { }
              <div className="flex gap-4">
                { }
                <div className="flex flex-1 flex-col justify-center max-w-2xs">
                  <h4 className="mt-8 mb-2 font-semibold">Enter Value</h4>
                  <input
                    type={
                      currentCategory.id === "numberSystem" ? "text" : "number"
                    }
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Enter a number..."
                    className="w-full p-2 rounded-lg shadow-sm border border-gray-300 outline-none transition-all duration-200 focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400"
                  />
                </div>

                { }
                <div className="flex flex-1 flex-col justify-center max-w-xs">
                  <h4 className="mt-8 mb-1.5 font-semibold">From</h4>
                  <select
                    value={fromUnit}
                    onChange={(e) => setFromUnit(e.target.value)}
                    className="p-2.5 rounded-lg shadow-sm border border-gray-300 outline-none transition-all duration-200 focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400"
                  >
                    {currentCategory.units.map((unit) => (
                      <option key={unit.value} value={unit.value}>
                        {unit.label}
                      </option>
                    ))}
                  </select>
                </div>

                { }
                <div className="flex items-end">
                  <button
                    type="button"
                    className="group w-12 h-12 rounded-lg border-2 border-indigo-300 flex items-center justify-center bg-white shadow-sm hover:bg-indigo-50 hover:shadow-md transition-all duration-200 active:scale-95"
                    onClick={() => {
                      const temp = fromUnit;
                      setFromUnit(toUnit);
                      setToUnit(temp);
                    }}
                  >
                    <ArrowLeftRight className="text-indigo-800 transition-transform duration-300 group-hover:rotate-180" />
                  </button>
                </div>

                { }
                <div className="flex flex-1 flex-col justify-center max-w-xs">
                  <h4 className="mt-8 mb-1.5 font-semibold">To</h4>
                  <select
                    value={toUnit}
                    onChange={(e) => setToUnit(e.target.value)}
                    className="p-2.5 rounded-lg shadow-sm border border-gray-300 outline-none transition-all duration-200 focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400"
                  >
                    {currentCategory.units.map((unit) => (
                      <option key={unit.value} value={unit.value}>
                        {unit.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              { }
              <div className="max-w-5xl mt-6 p-5 rounded-2xl bg-indigo-50 border border-indigo-100 min-h-25 transition-all duration-300 hover:shadow-sm">
                <p className="text-sm font-medium text-black mb-2">
                  {currentCategory.id === "currency" ? "Amount" : "Result"}
                </p>
                <p className="text-lg md:text-xl text-gray-400">
                  {result !== "" ? result : "Converted result will appear here"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full rounded-x h-5 mx-auto">
        <Footer />
      </div>
    </div>
  );
};

export default Homepage;
