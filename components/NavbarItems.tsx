import React from 'react';

interface NavbarItemProps {
     label: string;
     active?: boolean;
}


const NavbarItem: React.FC<NavbarItemProps> = ({ label, active }) => {
     return (
          <div className={`cursor-pointer hover:text-gray-300 transition ${active ? "text-white" : "text-gray-200"}`}>
               {label}
          </div>
     )
};

export default NavbarItem;