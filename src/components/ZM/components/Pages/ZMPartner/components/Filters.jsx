import { demoZones, demoStates, demoDistricts, demoTaluks } from "./data/constants";

const Filters = ({
  filterZone,
  setFilterZone,
  filterState,
  setFilterState,
  filterDistrict,
  setFilterDistrict,
  filterTaluk,
  setFilterTaluk,
  filterASM,
  setFilterASM,
  asms
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
      <div className="flex flex-col">
        <label className="text-gray-700 font-medium mb-2 text-sm">Filter by Zone</label>
        <select
          value={filterZone}
          onChange={(e) => setFilterZone(e.target.value)}
          className="border border-gray-300/80 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 text-sm"
        >
          <option value="">All Zones</option>
          {demoZones.map((zone) => (
            <option key={zone} value={zone}>{zone}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col">
        <label className="text-gray-700 font-medium mb-2 text-sm">Filter by State</label>
        <select
          value={filterState}
          onChange={(e) => setFilterState(e.target.value)}
          className="border border-gray-300/80 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 text-sm"
        >
          <option value="">All States</option>
          {demoStates.map((state) => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col">
        <label className="text-gray-700 font-medium mb-2 text-sm">Filter by District</label>
        <select
          value={filterDistrict}
          onChange={(e) => setFilterDistrict(e.target.value)}
          className="border border-gray-300/80 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 text-sm"
        >
          <option value="">All Districts</option>
          {filterState &&
            demoDistricts[filterState]?.map((district) => (
              <option key={district} value={district}>{district}</option>
            ))}
        </select>
      </div>

      <div className="flex flex-col">
        <label className="text-gray-700 font-medium mb-2 text-sm">Filter by Taluk</label>
        <select
          value={filterTaluk}
          onChange={(e) => setFilterTaluk(e.target.value)}
          className="border border-gray-300/80 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 text-sm"
        >
          <option value="">All Taluks</option>
          {filterDistrict &&
            demoTaluks[filterDistrict]?.map((taluk) => (
              <option key={taluk} value={taluk}>{taluk}</option>
            ))}
        </select>
      </div>

      <div className="flex flex-col">
        <label className="text-gray-700 font-medium mb-2 text-sm">Filter by ASM</label>
        <select
          value={filterASM}
          onChange={(e) => setFilterASM(e.target.value)}
          className="border border-gray-300/80 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 text-sm"
        >
          <option value="">All ASMs</option>
          {asms.map((asm) => (
            <option key={asm.id} value={asm.id}>{asm.name}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Filters;