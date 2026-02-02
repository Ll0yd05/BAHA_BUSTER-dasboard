import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import RightPanel from './RightPanel';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen bg-[#f8fafc]">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-4">
          {children}
        </main>
      </div>
      <RightPanel />
    </div>
  );
};

export default Layout;
