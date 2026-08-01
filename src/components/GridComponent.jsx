import { useState } from "react";

const initialData = [
  {
    isSelected: false,
    id: 1,
  },
  {
    isSelected: false,
    id: 2,
  },
  {
    isSelected: false,
    id: 3,
  },
  {
    isSelected: false,
    id: 4,
  },
  {
    isSelected: false,
    id: 5,
  },
  {
    isSelected: false,
    id: 6,
  },
  {
    isSelected: false,
    id: 7,
  },
  {
    isSelected: false,
    id: 8,
  },
  {
    isSelected: false,
    id: 9,
  },
];

const GridComponent = () => {
  const [gridData, setGridData] = useState(initialData);
  const [counter, setCounter] = useState(0);

  const handleClick = (item) => {
    if (item.value) return;
    let newCount = counter + 1;
    setCounter((prev) => {
      const gridItem = gridData.find((v) => v.id === item.id);
      if (!gridItem.value) {
        return prev + 1;
      }
      return prev;
    });
    setGridData((prev) => {
      return prev.map((gridItem) => {
        if (gridItem.id === item.id)
          return { ...gridItem, value: newCount, isSelected: true };
        return gridItem;
      });
    });
  };
  function handleClear() {
    setGridData(initialData);
    setCounter(0);
  }
  return (
    <>
      <div className="grid grid-cols-3 gap-4">
        {gridData.map((item, index) => (
          <div
            className={`border cursor-pointer w-20 h-20 border-white rounded-md transition-all duration-200 flex items-center justify-center text-black text-bold text-2xl ${item.isSelected ? "bg-white" : "bg-transparent hover:bg-white"}`}
            onClick={() => handleClick(item, index)}
            key={index + `VV`}
          >
            {item.value ? item.value : ""}
          </div>
        ))}
      </div>
      <button
        className="bg-white cursor-pointer mx-auto text-black px-5 py-2 rounded-md mt-4 text-md flex"
        onClick={handleClear}
      >
        Clear
      </button>
    </>
  );
};

export default GridComponent;
