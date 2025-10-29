import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-purple-950 mb-5 ">
      <div className="container mx-auto flex justify-around items-center py-1 px-6 text-white">
        <div className="text-xl font-bold">iTask</div>
        <ul className="flex gap-6 text-sm font-medium">
          <li className="hover:underline cursor-pointer">Home</li>
          <li className="hover:underline cursor-pointer">Your Tasks</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
