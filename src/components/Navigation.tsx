import { NavLink } from 'react-router-dom';

const Navigation = () => {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
      isActive
        ? 'bg-white text-purple-600 shadow-md'
        : 'text-white hover:bg-white/20'
    }`;

  return (
    <nav className="bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-white text-2xl font-bold">✨ Pokédex</div>
          <div className="flex gap-2">
            <NavLink to="/" end className={navLinkClass}>
              Page Controls
            </NavLink>
            <NavLink to="/infinite-scroll" className={navLinkClass}>
              Infinite Scroll
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
