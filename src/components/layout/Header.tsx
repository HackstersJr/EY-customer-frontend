import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCustomerVehicles } from '@/hooks/useCustomerVehicles';
import { useState } from 'react';
import { Car, Calendar, History, User } from 'lucide-react';

export const Header = () => {
  const { data: vehicles } = useCustomerVehicles();
  const [selectedVehicleId, setSelectedVehicleId] = useState(vehicles?.[0]?.id || '');
  
  // Auto-hide header on scroll
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0.95]);
  const headerBlur = useTransform(scrollY, [0, 50], [0, 20]);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10"
      style={{
        opacity: headerOpacity,
        backdropFilter: useTransform(headerBlur, (value) => `blur(${value}px)`),
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo and Brand */}
          <Link to="/customer/dashboard" className="flex items-center gap-3 group">
            <motion.div
              className="w-10 h-10 bg-gradient-to-br from-tesla-blue-600 to-blue-600 rounded-xl flex items-center justify-center shadow-glow-blue"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: 'spring' as const, stiffness: 400 }}
            >
              <Car className="w-6 h-6 text-white" />
            </motion.div>
            <div>
              <span className="text-xl font-bold gradient-text">Predictive</span>
              <span className="text-xl font-light text-white ml-2">Maintenance</span>
            </div>
          </Link>

          {/* Center - Vehicle Selector */}
          <motion.div
            className="glass-strong px-6 py-3 rounded-2xl flex items-center gap-3 min-w-[280px]"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring' as const, stiffness: 400 }}
          >
            <Car className="w-5 h-5 text-tesla-blue-400" />
            <select
              id="vehicle-select"
              value={selectedVehicleId}
              onChange={(e) => setSelectedVehicleId(e.target.value)}
              className="flex-1 bg-transparent text-white font-medium focus:outline-none cursor-pointer"
            >
              {vehicles?.map((vehicle) => (
                <option key={vehicle.id} value={vehicle.id} className="bg-black text-white">
                  {vehicle.make} {vehicle.model} • {vehicle.registrationNumber}
                </option>
              ))}
            </select>
          </motion.div>

          {/* Right - Navigation Links */}
          <nav className="flex items-center gap-2">
            <NavLink to="/customer/appointments" icon={<Calendar className="w-5 h-5" />}>
              Appointments
            </NavLink>
            <NavLink to="/customer/history" icon={<History className="w-5 h-5" />}>
              History
            </NavLink>
            
            {/* User Avatar */}
            <motion.div
              className="ml-4 pl-4 border-l border-white/10 flex items-center gap-3 cursor-pointer group"
              whileHover={{ scale: 1.05 }}
            >
              <div className="glass-strong w-10 h-10 rounded-full flex items-center justify-center group-hover:shadow-glow-blue transition-all">
                <User className="w-5 h-5 text-tesla-blue-400" />
              </div>
              <span className="text-sm font-medium text-white hidden lg:block">John Doe</span>
            </motion.div>
          </nav>
        </div>
      </div>
    </motion.header>
  );
};

const NavLink = ({
  to,
  icon,
  children,
}: {
  to: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) => (
  <Link to={to}>
    <motion.div
      className="glass-strong px-4 py-2.5 rounded-xl flex items-center gap-2 hover:bg-white/10 transition-colors"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      <span className="text-tesla-blue-400">{icon}</span>
      <span className="text-sm font-medium text-white hidden md:block">{children}</span>
    </motion.div>
  </Link>
);
