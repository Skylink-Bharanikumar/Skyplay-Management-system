import { motion } from "framer-motion";
import { cardVariants } from "./data/constants";

const AssignmentsTable = ({
  assignments,
  filterZone,
  filterState,
  filterDistrict,
  filterTaluk,
  filterASM,
  onEditAssignment,
  onDeleteAssignment
}) => {
  const filteredAssignments = assignments.filter(
    (assignment) =>
      (!filterZone || assignment.zone === filterZone) &&
      (!filterState || assignment.state === filterState) &&
      (!filterDistrict || assignment.district === filterDistrict) &&
      (!filterTaluk || assignment.taluk === filterTaluk) &&
      (!filterASM || assignment.asmId === filterASM)
  );

  if (filteredAssignments.length === 0) {
    return (
      <div className="text-center py-16 bg-gray-50/30 rounded-2xl border border-gray-200/50">
        <div className="text-5xl mb-4 opacity-40">👥</div>
        <h3 className="text-lg font-medium text-gray-700 mb-2">
          No Assignments Found
        </h3>
        <p className="text-gray-500 max-w-sm mx-auto">
          No partner assignments match your current filters.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200/60 overflow-hidden shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50/80 border-b border-gray-200/60">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">ASM Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Partner Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Zone</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">State</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">District</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Taluk</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200/60">
            {filteredAssignments.map((assignment, index) => (
              <motion.tr
                key={assignment.id}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: index * 0.1 }}
                className="hover:bg-gray-50/50 transition-colors"
              >
                <td className="px-6 py-4 text-sm text-gray-900">{assignment.asmName}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{assignment.partnerName}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{assignment.zone}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{assignment.state}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{assignment.district}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{assignment.taluk}</td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onEditAssignment(assignment)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Edit
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onDeleteAssignment(assignment.id)}
                      className="text-red-600 hover:text-red-800 text-sm font-medium"
                    >
                      Delete
                    </motion.button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssignmentsTable;