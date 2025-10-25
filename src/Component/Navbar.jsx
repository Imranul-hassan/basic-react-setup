

const Navbar = () => {
  return (
    <div className="bg-[#122c51] text-white shadow sticky top-0 z-50">
      <div className="flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <div className="flex items-center gap-2">
          {/* <img  alt="Logo" className="h-10 w-24 rounded-md" /> */}
          <p>Akib</p>
        </div>

        {/* Menu links */}
        <ul className="hidden md:flex gap-6 font-semibold">
          <li><a href="/">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
