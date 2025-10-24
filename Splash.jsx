import React, { useState, useEffect } from 'react';
import { Store, Zap, Truck, Shield, Leaf, ChevronLeft, Package } from 'lucide-react';



// Zolu Logo component to match the uploaded design
const ZoluLogo = ({ size = 'text-5xl' }) => (
    <h1 className={`flex items-end font-bold text-gray-900 ${size} leading-none`}>
        <span className="pb-1">zolu</span>
        <Leaf className="w-8 h-8 text-green-600 mb-1" fill="#4ade80" />
    </h1>
);

// 1. Header Navigation (Simplified)
const Header = ({ navigate }) => (
  <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
      <div className="cursor-pointer" onClick={() => navigate('dashboard')}>
        <ZoluLogo size="text-2xl" />
      </div>
    </div>
  </header>
);


const SplashScreen = ({ navigate }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('location');
        }, 1500); // 1.5 second splash screen
        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-white">
            <ZoluLogo size="text-7xl" />
        </div>
    );
};

const LocationSelection = ({ navigate, selectedLocation, setSelectedLocation }) => {
    const locations = ['Abuja', 'Lagos', 'Port-Harcourt'];
    
    const handleContinue = () => {
        if (selectedLocation) {
            navigate('role');
        }
    };

    return (
        <div className="flex flex-col items-center p-6 min-h-screen bg-white">
            <div className="pt-20 pb-12 text-center">
                <ZoluLogo size="text-4xl" />
            </div>
            
            <h2 className="text-xl font-medium text-gray-900 mb-8">Select your location</h2>

            <div className="w-full max-w-sm bg-white rounded-xl shadow-lg border border-gray-100 p-6 space-y-4">
                {locations.map((loc) => (
                    <label key={loc} className="flex justify-between items-center py-2 cursor-pointer">
                        <span className="text-lg text-gray-800">{loc}</span>
                        <input
                            type="radio"
                            name="location"
                            value={loc}
                            checked={selectedLocation === loc}
                            onChange={() => setSelectedLocation(loc)}
                            className="h-5 w-5 text-green-600 border-gray-300 focus:ring-green-500"
                        />
                    </label>
                ))}
            </div>

            <div className="w-full max-w-sm mt-12">
                <button
                    onClick={handleContinue}
                    disabled={!selectedLocation}
                    className={`w-full py-4 rounded-xl font-semibold text-lg transition duration-200 shadow-md ${
                        selectedLocation
                            ? 'bg-green-600 text-white hover:bg-green-700'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                >
                    Continue
                </button>
            </div>
        </div>
    );
};

const RoleSelection = ({ navigate, selectedRole, setSelectedRole }) => {
    const roles = [
        { name: 'Vendor', icon: Store, description: 'Sell your products to customers', iconColor: 'text-red-500' },
        { name: 'Brand', icon: Zap, description: 'Manage your products catalog', iconColor: 'text-blue-500' },
        { name: 'Rider', icon: Truck, description: 'Deliver orders to customers', iconColor: 'text-teal-500' },
        { name: 'Admin', icon: Shield, description: 'Manage platform operations', iconColor: 'text-yellow-600' },
    ];

    const handleContinue = () => {
        if (selectedRole) {
            navigate('dashboard'); 
        }
    };

    return (
        <div className="flex flex-col items-center p-6 min-h-screen bg-white">
            <div className="pt-20 pb-12 text-center">
                <ZoluLogo size="text-4xl" />
            </div>

            <h2 className="text-xl font-medium text-gray-900 mb-8">Welcome</h2>
            <p className="text-gray-500 mb-10">Choose your role to continue</p>

            <div className="w-full max-w-sm space-y-4">
                {roles.map((role) => (
                    <button
                        key={role.name}
                        onClick={() => setSelectedRole(role.name)}
                        className={`w-full text-left p-4 rounded-xl shadow-md border transition duration-150 flex items-center space-x-4 ${
                            selectedRole === role.name 
                                ? 'border-green-600 bg-green-50 ring-2 ring-green-600'
                                : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                    >
                        <role.icon className={`w-8 h-8 ${role.iconColor}`} />
                        <div>
                            <p className="font-semibold text-gray-900">{role.name}</p>
                            <p className="text-sm text-gray-500">{role.description}</p>
                        </div>
                    </button>
                ))}
            </div>

            <div className="w-full max-w-sm mt-12">
                <button
                    onClick={handleContinue}
                    disabled={!selectedRole}
                    className={`w-full py-4 rounded-xl font-semibold text-lg transition duration-200 shadow-md ${
                        selectedRole
                            ? 'bg-green-600 text-white hover:bg-green-700'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                >
                    Continue
                </button>
            </div>
        </div>
    );
};

const DashboardView = ({ selectedRole, selectedLocation }) => {
    return (
        <div className="max-w-2xl mx-auto p-8 my-12 bg-white rounded-xl shadow-2xl border border-gray-100 text-center">
            <Package size={48} className="text-green-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome, {selectedRole}!</h2>
            <p className="text-lg text-gray-600 mb-6">
                You have successfully selected your role for the Zolu platform in **{selectedLocation}**.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="font-semibold text-gray-700">Role: <span className="text-green-600">{selectedRole}</span></p>
                <p className="font-semibold text-gray-700">Location: <span className="text-green-600">{selectedLocation}</span></p>
            </div>
            <p className="mt-6 text-gray-500 text-sm">
                This is your dedicated dashboard view. You can use the back button below to restart the flow.
            </p>
            <button
                onClick={() => window.location.reload()}
                className="mt-6 py-3 px-6 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition duration-200 shadow-md flex items-center mx-auto"
            >
                <ChevronLeft size={20} className="mr-2" /> Start Over
            </button>
        </div>
    );
};


// --- MAIN APP COMPONENT ---
const App = () => {
  // State is now focused purely on the onboarding process
  const [view, setView] = useState('splash');
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);

  const navigate = (newView) => {
    setView(newView);
  };

  let content;
  let showHeader = false;

  switch (view) {
    case 'splash':
      content = <SplashScreen navigate={navigate} />;
      break;
    case 'location':
        content = <LocationSelection 
            navigate={navigate} 
            selectedLocation={selectedLocation} 
            setSelectedLocation={setSelectedLocation}
        />;
        break;
    case 'role':
        content = <RoleSelection 
            navigate={navigate} 
            selectedRole={selectedRole} 
            setSelectedRole={setSelectedRole}
        />;
        break;
    case 'dashboard':
    default:
      showHeader = true;
      content = (
        <DashboardView
          selectedRole={selectedRole || 'User'}
          selectedLocation={selectedLocation || 'Lagos'}
        />
      );
      break;
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      {showHeader && <Header navigate={navigate} />}
      <main className={!showHeader ? 'pb-0' : 'pb-12'}>
        {content}
      </main>
      
      {showHeader && (
        <footer className="bg-gray-100 text-gray-600 p-4 text-center text-sm border-t">
            <div className="max-w-7xl mx-auto">
                <p>&copy; {new Date().getFullYear()} Zolu Nigeria. All rights reserved.</p>
            </div>
        </footer>
      )}
    </div>
  );
};

export default App;
