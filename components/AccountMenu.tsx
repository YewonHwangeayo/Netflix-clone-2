import {signOut} from "next-auth/react";
import React from "react";

interface AccountMenuProps {
     visible?: boolean;    
}

const AccountMenu: React.FC<AccountMenuProps> = ({ visible }) => {
     return (
          <div className={`bg-black w-56 absolute top-8 right-0 py-5 flex-col border-2 border-gray-800 flex ${visible ? "block" : "hidden"}`}>
               <div className="flex flex-col gap-4">
                    <div className="px-3 flex flex-row items-center gap-3 text-white">
                         <img src="/images/default-blue.jpg" alt="Profile" className="w-6 h-6 rounded-md" />
                         <p>Username</p>
                    </div>
                    <hr className='bg-gray-600 border-0 h-px my-4' />
                    <div onClick={() => signOut()} className='px-3 text-center text-white hover:underline cursor-pointer'>
                         Sign Out of Netflix
                    </div>
               </div>

          </div>
     );
};

export default AccountMenu;