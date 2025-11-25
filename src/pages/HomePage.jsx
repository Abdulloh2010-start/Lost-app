import { Plus, Search, Shield } from "lucide-react";

const HomePage = () => {
  return (
    <>
      {/* Header */}
      <header className="text-center py-16 px-6 bg-white mt-[100px]">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Even Lost, I Found
        </h1>
        <p className="text-gray-500 max-w-xl sm:max-w-2xl mx-auto mb-8 text-sm sm:text-base">
          The community platform that connects people who have lost items
          with those who have found them.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center sm:space-x-4 space-y-4 sm:space-y-0 mb-12">
          <button className="flex items-center justify-center space-x-2 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 w-full sm:w-auto">
            <Plus size={18} />
            <span>Report an Item</span>
          </button>
          <button className="flex items-center justify-center space-x-2 px-5 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 w-full sm:w-auto">
            <Search size={18} />
            <span>Search Lost Items</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mt-[140px]">
          <div className="bg-[#F5EDED] rounded-xl p-6 py-10 shadow-sm hover:shadow-md h-auto flex flex-col items-center justify-between cursor-pointer">
            <Plus className="w-8 h-8 mb-4 text-gray-700" />
            <h3 className="font-semibold text-lg text-center">Report Lost Items</h3>
            <p className="text-gray-500 text-sm mt-2 text-center">
              Quickly report your lost items with details and images to
              increase your chances of finding them.
            </p>
          </div>

          <div className="bg-[#F5EDED] rounded-xl p-6 py-10 shadow-sm hover:shadow-md h-auto flex flex-col items-center justify-between cursor-pointer">
            <Search className="w-8 h-8 mb-4 text-gray-700" />
            <h3 className="font-semibold text-lg text-center">Find Items</h3>
            <p className="text-gray-500 text-sm mt-2 text-center">
              Search for items by category, location, and date.
            </p>
          </div>

          <div className="bg-[#F5EDED] rounded-xl p-6 py-10 shadow-sm hover:shadow-md h-auto flex flex-col items-center justify-between cursor-pointer">
            <Shield className="w-8 h-8 mb-4 text-gray-700" />
            <h3 className="font-semibold text-lg text-center">Verification System</h3>
            <p className="text-gray-500 text-sm mt-2 text-center">
              Ensures that items are returned to their rightful owners.
            </p>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">About Even Lost, I Found</h2>
          <p className="text-gray-500 mb-6 text-sm sm:text-base">
            Even Lost, I Found is a safe and reliable platform where anyone can report lost items or help return them to their owners. Our mission is to create a community that cares and connects people.
          </p>
          <p className="text-gray-500 text-sm sm:text-base">
            Users can track reported items, search by categories, and communicate safely. Each item is verified to ensure it reaches the rightful owner.
          </p>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#F0F4FF] rounded-xl p-6 flex flex-col items-center justify-center">
              <Plus className="w-10 h-10 mb-4 text-blue-600" />
              <h3 className="font-semibold text-lg mb-2">Report</h3>
              <p className="text-gray-500 text-sm text-center">
                Submit a lost item with details and images to help others identify it.
              </p>
            </div>
            <div className="bg-[#F0F4FF] rounded-xl p-6 flex flex-col items-center justify-center">
              <Search className="w-10 h-10 mb-4 text-blue-600" />
              <h3 className="font-semibold text-lg mb-2">Search</h3>
              <p className="text-gray-500 text-sm text-center">
                Look for lost items by category, location, or date.
              </p>
            </div>
            <div className="bg-[#F0F4FF] rounded-xl p-6 flex flex-col items-center justify-center">
              <Shield className="w-10 h-10 mb-4 text-blue-600" />
              <h3 className="font-semibold text-lg mb-2">Verify & Return</h3>
              <p className="text-gray-500 text-sm text-center">
                Items are verified and returned to the rightful owner safely.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-12 px-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Even Lost, I Found. All rights reserved.
      </footer>
    </>
  );
};

export default HomePage;