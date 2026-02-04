
function Sidebar({ category, selectedBrands, setSelectedBrands }) {
  console.log(selectedBrands);

  
  return (
    <div className="w-64 bg-gray-100 p-4 h-screen sticky top-16 overflow-y-auto shadow-inner">
      <h2 className="text-2xl font-bold mb-6 text-pink-600">Filters</h2>
      <div className="mb-6">
        <h3 className="font-medium text-pink-600 mb-6 text-xl">Category</h3>
        {category.map((p) => (
          <label className="text-xl flex items-center mb-3 cursor-pointer">
            <input
              type="checkbox"
              className="mr-2 accent-amber-300 "
              value={selectedBrands.includes(category)}
              onChange={() =>
                setSelectedBrands(
                  selectedBrands.includes(category)
                    ? selectedBrands.filter((b) => b !== category)
                    : [...setSelectedBrands, category]
                )
              }
            />
            {p.charAt(0).toUpperCase() + p.slice(1)}
          </label>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;
