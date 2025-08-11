import React, { useState, useEffect, useCallback } from 'react';
import { Play, Building, TrendingUp, DollarSign, Film, Coffee, Hammer, Monitor, User, Settings, Save, Menu, X, Plus, Minus, Star, Award, Target, Bell } from 'lucide-react';

// Custom hook for game state management
const useGameState = () => {
  const [gameData, setGameData] = useState({
    user: {
      name: 'Player',
      netWorth: 50000,
      creditScore: 650,
      level: 1,
      experience: 0
    },
    companies: [],
    portfolio: {
      stocks: [],
      totalValue: 0
    },
    loans: [],
    achievements: [],
    settings: {
      autoSave: true,
      notifications: true,
      reducedMotion: false,
      darkMode: true
    }
  });

  const [activeView, setActiveView] = useState('dashboard');
  const [showMenu, setShowMenu] = useState(false);

  // Simulate passive income
  useEffect(() => {
    const interval = setInterval(() => {
      setGameData(prev => ({
        ...prev,
        user: {
          ...prev.user,
          netWorth: prev.user.netWorth + prev.companies.reduce((sum, company) => sum + (company.passiveIncome || 0), 0)
        }
      }));
    }, 5000); // Every 5 seconds for demo

    return () => clearInterval(interval);
  }, [gameData.companies]);

  return { gameData, setGameData, activeView, setActiveView, showMenu, setShowMenu };
};

// Glass button component
const GlassButton = ({ children, variant = 'primary', size = 'md', onClick, className = '', disabled = false }) => {
  const baseClasses = 'relative overflow-hidden transition-all duration-300 ease-out backdrop-blur-md border font-medium';
  const variants = {
    primary: 'bg-white/15 border-white/20 text-white hover:bg-white/25 hover:scale-[1.01] active:scale-[0.98]',
    secondary: 'bg-white/8 border-white/10 text-white/90 hover:bg-white/15 hover:scale-[1.01] active:scale-[0.98]',
    success: 'bg-emerald-500/20 border-emerald-400/30 text-emerald-100 hover:bg-emerald-500/30',
    danger: 'bg-red-500/20 border-red-400/30 text-red-100 hover:bg-red-500/30'
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-lg',
    md: 'px-4 py-2 text-sm rounded-xl',
    lg: 'px-6 py-3 text-base rounded-2xl'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      <div className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700"></div>
    </button>
  );
};

// Glass panel component
const GlassPanel = ({ children, className = '', blur = 'md', opacity = 'primary' }) => {
  const blurLevels = {
    sm: 'backdrop-blur-sm',
    md: 'backdrop-blur-md',
    lg: 'backdrop-blur-lg',
    xl: 'backdrop-blur-xl'
  };
  const opacityLevels = {
    primary: 'bg-white/15',
    secondary: 'bg-white/8',
    tertiary: 'bg-white/5',
    modal: 'bg-white/15'
  };

  return (
    <div className={`${opacityLevels[opacity]} ${blurLevels[blur]} border border-white/20 rounded-2xl p-6 shadow-2xl ${className}`}>
      {children}
    </div>
  );
};

// Company card component
const CompanyCard = ({ company, onUpgrade }) => (
  <GlassPanel className="hover:bg-white/20 transition-all duration-300">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center">
          {company.icon}
        </div>
        <div>
          <h3 className="text-white font-medium">{company.name}</h3>
          <p className="text-white/60 text-sm">{company.industry}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-emerald-400 font-medium">${(company.passiveIncome || 0).toLocaleString()}/min</p>
        <p className="text-white/60 text-sm">Level {company.level || 1}</p>
      </div>
    </div>
    <div className="flex justify-between items-center">
      <div className="text-sm text-white/80">
        <p>Revenue: ${(company.revenue || 0).toLocaleString()}</p>
        <p>Employees: {company.employees || 1}</p>
      </div>
      <GlassButton size="sm" onClick={() => onUpgrade(company.id)}>
        <Plus className="w-4 h-4" />
        Upgrade
      </GlassButton>
    </div>
  </GlassPanel>
);

// Stock card component
const StockCard = ({ stock }) => (
  <GlassPanel opacity="secondary" className="hover:bg-white/15 transition-all duration-300">
    <div className="flex items-center justify-between mb-2">
      <div>
        <h4 className="text-white font-medium">{stock.symbol}</h4>
        <p className="text-white/60 text-sm">{stock.name}</p>
      </div>
      <div className="text-right">
        <p className="text-white font-medium">${stock.price}</p>
        <p className={`text-sm ${stock.change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
          {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
        </p>
      </div>
    </div>
    <div className="flex gap-2">
      <GlassButton size="sm" variant="success" className="flex-1">Buy</GlassButton>
      <GlassButton size="sm" variant="danger" className="flex-1">Sell</GlassButton>
    </div>
  </GlassPanel>
);

// Navigation component
const Navigation = ({ activeView, setActiveView, showMenu, setShowMenu }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <Building className="w-5 h-5" /> },
    { id: 'companies', label: 'Companies', icon: <Building className="w-5 h-5" /> },
    { id: 'stocks', label: 'Stocks', icon: <TrendingUp className="w-5 h-5" /> },
    { id: 'loans', label: 'Loans', icon: <DollarSign className="w-5 h-5" /> },
    { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" /> }
  ];

  return (
    <>
      {/* Mobile menu button */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <GlassButton onClick={() => setShowMenu(!showMenu)}>
          {showMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </GlassButton>
      </div>

      {/* Mobile menu overlay */}
      {showMenu && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={() => setShowMenu(false)} />
      )}

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-64 z-40 transition-transform duration-300 ${showMenu ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <GlassPanel className="h-full rounded-none md:rounded-r-2xl border-l-0">
          <div className="mb-8 pt-4">
            <h1 className="text-2xl font-bold text-white">BizIdle</h1>
            <p className="text-white/60">Entrepreneur Game</p>
          </div>
          
          <nav className="space-y-2">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id);
                  setShowMenu(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeView === item.id 
                    ? 'bg-white/20 text-white' 
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </GlassPanel>
      </div>
    </>
  );
};

// Main app component
const BizIdle = () => {
  const { gameData, setGameData, activeView, setActiveView, showMenu, setShowMenu } = useGameState();

  // Sample data
  const sampleCompanies = [
    {
      id: 1,
      name: 'Pixel Studios',
      industry: 'Film/TV',
      icon: <Film className="w-6 h-6 text-white" />,
      level: 2,
      passiveIncome: 150,
      revenue: 25000,
      employees: 8
    },
    {
      id: 2,
      name: 'Bean There Coffee',
      industry: 'Coffee',
      icon: <Coffee className="w-6 h-6 text-white" />,
      level: 1,
      passiveIncome: 80,
      revenue: 12000,
      employees: 3
    }
  ];

  const sampleStocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 175.23, change: 2.45 },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 242.67, change: -1.23 },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.91, change: 0.87 }
  ];

  const handleUpgrade = (companyId) => {
    // Upgrade logic would go here
    console.log('Upgrading company:', companyId);
  };

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <GlassPanel>
                <div className="text-center">
                  <DollarSign className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <p className="text-white/60">Net Worth</p>
                  <p className="text-2xl font-bold text-white">${gameData.user.netWorth.toLocaleString()}</p>
                </div>
              </GlassPanel>
              <GlassPanel>
                <div className="text-center">
                  <Star className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                  <p className="text-white/60">Credit Score</p>
                  <p className="text-2xl font-bold text-white">{gameData.user.creditScore}</p>
                </div>
              </GlassPanel>
              <GlassPanel>
                <div className="text-center">
                  <Award className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <p className="text-white/60">Level</p>
                  <p className="text-2xl font-bold text-white">{gameData.user.level}</p>
                </div>
              </GlassPanel>
            </div>

            <GlassPanel>
              <h2 className="text-xl font-semibold text-white mb-4">Recent Activity</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                  <p className="text-white/80">Pixel Studios generated $150 in passive income</p>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <p className="text-white/80">AAPL stock price increased by 2.45%</p>
                </div>
              </div>
            </GlassPanel>
          </div>
        );

      case 'companies':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">My Companies</h2>
              <GlassButton>
                <Plus className="w-4 h-4" />
                New Company
              </GlassButton>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {sampleCompanies.map(company => (
                <CompanyCard key={company.id} company={company} onUpgrade={handleUpgrade} />
              ))}
            </div>
          </div>
        );

      case 'stocks':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Stock Market</h2>
              <GlassButton>
                <TrendingUp className="w-4 h-4" />
                Portfolio
              </GlassButton>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sampleStocks.map(stock => (
                <StockCard key={stock.symbol} stock={stock} />
              ))}
            </div>
          </div>
        );

      case 'loans':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Loan Center</h2>
            <GlassPanel>
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-white mb-2">Your Credit Score</h3>
                <div className="text-4xl font-bold text-emerald-400">{gameData.user.creditScore}</div>
                <p className="text-white/60 mt-2">Excellent - You qualify for premium rates</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <GlassPanel opacity="secondary">
                  <h4 className="text-white font-medium mb-2">Business Loan</h4>
                  <p className="text-white/60 text-sm mb-3">Up to $100,000 • 5.2% APR</p>
                  <GlassButton size="sm" className="w-full">Apply Now</GlassButton>
                </GlassPanel>
                <GlassPanel opacity="secondary">
                  <h4 className="text-white font-medium mb-2">Equipment Financing</h4>
                  <p className="text-white/60 text-sm mb-3">Up to $250,000 • 4.8% APR</p>
                  <GlassButton size="sm" className="w-full">Apply Now</GlassButton>
                </GlassPanel>
              </div>
            </GlassPanel>
          </div>
        );

      case 'profile':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Profile</h2>
            <GlassPanel>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{gameData.user.name}</h3>
                  <p className="text-white/60">Level {gameData.user.level} Entrepreneur</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-white/10">
                  <span className="text-white/80">Auto Save</span>
                  <div className="w-12 h-6 bg-emerald-500 rounded-full p-1 transition-colors">
                    <div className="w-4 h-4 bg-white rounded-full ml-auto transition-transform"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/10">
                  <span className="text-white/80">Notifications</span>
                  <div className="w-12 h-6 bg-emerald-500 rounded-full p-1 transition-colors">
                    <div className="w-4 h-4 bg-white rounded-full ml-auto transition-transform"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-white/80">Reduced Motion</span>
                  <div className="w-12 h-6 bg-gray-500 rounded-full p-1 transition-colors">
                    <div className="w-4 h-4 bg-white rounded-full transition-transform"></div>
                  </div>
                </div>
              </div>
            </GlassPanel>
          </div>
        );

      default:
        return <div className="text-white">View not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-l from-pink-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <Navigation 
        activeView={activeView} 
        setActiveView={setActiveView}
        showMenu={showMenu}
        setShowMenu={setShowMenu}
      />

      {/* Main content */}
      <div className="md:ml-64 p-4 md:p-8 min-h-screen">
        <div className="max-w-6xl mx-auto">
          {renderContent()}
        </div>
      </div>

      {/* Fixed save button */}
      <div className="fixed bottom-4 right-4">
        <GlassButton>
          <Save className="w-4 h-4" />
          Save Game
        </GlassButton>
      </div>
    </div>
  );
};

export default BizIdle;