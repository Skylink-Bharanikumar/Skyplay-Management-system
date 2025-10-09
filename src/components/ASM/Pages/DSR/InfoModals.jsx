import Modal from "./Modal";

export function ZonalManagerModal({ isOpen, onClose, zonalManager }) {
  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} title="Zonal Manager Details">
      {zonalManager ? (
        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center text-white text-lg sm:text-2xl font-bold">
              {zonalManager.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-800">
                {zonalManager.name}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                {zonalManager.region} Region
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Email:</span>
              <p className="text-gray-600 text-sm sm:text-base">
                {zonalManager.email}
              </p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Phone:</span>
              <p className="text-gray-600 text-sm sm:text-base">
                {zonalManager.phone}
              </p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Region:</span>
              <p className="text-gray-600 text-sm sm:text-base">
                {zonalManager.region}
              </p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Zone:</span>
              <p className="text-gray-600 text-sm sm:text-base">
                {zonalManager.zone}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-gray-600 text-sm sm:text-base">
          No zonal manager assigned
        </p>
      )}
    </Modal>
  );
}

export function DistrictsModal({ isOpen, onClose, districts }) {
  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} title="Assigned Districts">
      {districts && districts.length > 0 ? (
        <div className="space-y-3 sm:space-y-4">
          <p className="text-gray-600 text-sm sm:text-base">
            Total Districts: {districts.length}
          </p>
          <div className="grid gap-2 sm:gap-3 max-h-64 sm:max-h-96 overflow-y-auto">
            {districts.map((district) => (
              <div
                key={district.id}
                className="p-3 sm:p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <h4 className="font-semibold text-gray-800 text-sm sm:text-base">
                  {district.name}
                </h4>
                <p className="text-gray-600 text-xs sm:text-sm">
                  State: {district.state}
                </p>
                <div className="mt-1 sm:mt-2">
                  <span className="text-xs sm:text-sm font-medium text-gray-700">
                    Taluks:
                  </span>
                  <div className="flex flex-wrap gap-1 mt-0.5 sm:mt-1">
                    {district.taluks.map((taluk, index) => (
                      <span
                        key={index}
                        className="px-1.5 py-0.5 bg-gray-100 text-gray-700 rounded text-xs"
                      >
                        {taluk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-gray-600 text-sm sm:text-base">
          No districts assigned
        </p>
      )}
    </Modal>
  );
}