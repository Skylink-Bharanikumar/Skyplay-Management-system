import { useState } from "react";

const demoAsmList = [
  {
    id: 1,
    name: "John Doe",
    region: "South",
    state: "Karnataka",
    district: "Bangalore Urban",
    taluk: "Bangalore North",
  },
  {
    id: 2,
    name: "Priya Singh",
    region: "North",
    state: "Delhi",
    district: "New Delhi",
    taluk: "Chanakyapuri",
  },
  {
    id: 3,
    name: "Amit Kumar",
    region: "East",
    state: "West Bengal",
    district: "Kolkata",
    taluk: "Alipore",
  },
  {
    id: 4,
    name: "Fatima Khan",
    region: "West",
    state: "Maharashtra",
    district: "Mumbai",
    taluk: "Andheri",
  },
];

export default function Dashboard() {
  const [asmList] = useState(demoAsmList);

  return (
    <div className="min-h-screen bg-[#ECEDFF] flex flex-col items-center py-10">
      <div className="bg-white/95 backdrop-blur-sm p-8 rounded-xl shadow-2xl w-full max-w-4xl border border-[#D50E00]/20">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#D50E00] mb-2">
            Admin Dashboard
          </h1>
          <p className="text-[#D50E00]">
            ASM List by Region, State, District, Taluk
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow border border-[#D50E00]/10">
            <thead>
              <tr>
                <th className="px-4 py-3 text-left text-[#D50E00] font-semibold border-b border-[#D50E00]/20">
                  #
                </th>
                <th className="px-4 py-3 text-left text-[#D50E00] font-semibold border-b border-[#D50E00]/20">
                  ASM Name
                </th>
                <th className="px-4 py-3 text-left text-[#D50E00] font-semibold border-b border-[#D50E00]/20">
                  Region
                </th>
                <th className="px-4 py-3 text-left text-[#D50E00] font-semibold border-b border-[#D50E00]/20">
                  State
                </th>
                <th className="px-4 py-3 text-left text-[#D50E00] font-semibold border-b border-[#D50E00]/20">
                  District
                </th>
                <th className="px-4 py-3 text-left text-[#D50E00] font-semibold border-b border-[#D50E00]/20">
                  Taluk
                </th>
              </tr>
            </thead>
            <tbody>
              {asmList.map((asm, idx) => (
                <tr key={asm.id} className="hover:bg-[#D50E00]/10 transition">
                  <td className="px-4 py-3 border-b border-[#D50E00]/10">
                    {idx + 1}
                  </td>
                  <td className="px-4 py-3 border-b border-[#D50E00]/10">
                    {asm.name}
                  </td>
                  <td className="px-4 py-3 border-b border-[#D50E00]/10">
                    {asm.region}
                  </td>
                  <td className="px-4 py-3 border-b border-[#D50E00]/10">
                    {asm.state}
                  </td>
                  <td className="px-4 py-3 border-b border-[#D50E00]/10">
                    {asm.district}
                  </td>
                  <td className="px-4 py-3 border-b border-[#D50E00]/10">
                    {asm.taluk}
                  </td>
                </tr>
              ))}
              {asmList.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-6 text-[#D50E00]">
                    No ASM data available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
