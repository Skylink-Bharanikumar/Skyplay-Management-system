import { motion } from "framer-motion";

const Header = ({ onOpenMainModal }) => {
  return (
    <div className="bg-gradient-to-r from-white to-gray-50/70 border-b border-gray-100/60 px-4 sm:px-6 md:px-8 py-6 sm:py-8 mt-4">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-0">
        {/* Title & subtitle */}
        <div className="w-full md:w-auto">
          <motion.h1
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-2 sm:mb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Partner{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-500 relative">
              Management
              <motion.span
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-600"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              />
            </span>
          </motion.h1>
          <p className="text-gray-600 font-light text-sm sm:text-base">
            Manage partners and assign them to ASMs based on geographical locations
          </p>
        </div>

        {/* Manage Partners Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onOpenMainModal("addPartner")}
          className="w-full md:w-auto bg-red-600 hover:bg-red-700 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
        >
          <span className="text-xl sm:text-lg">+</span>
          <span className="text-sm sm:text-base">Manage Partners</span>
        </motion.button>
      </div>
    </div>
  );
};

export default Header;
