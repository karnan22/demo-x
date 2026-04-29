import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import TrendPanel from './components/TrendPanel.jsx';
import SuggestionPanel from './components/SuggestionPanel.jsx';
import Home from './pages/Home.jsx';
import Explore from './pages/Explore.jsx';
import Notifications from './pages/Notifications.jsx';
import Messages from './pages/Messages.jsx';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className={`app-shell ${sidebarOpen ? 'sidebar-open' : ''}`}>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="main-panel">
        <Topbar onMenuClick={() => setSidebarOpen((value) => !value)} searchQuery={searchQuery} onSearch={setSearchQuery} />
        <section className="page-content">
          <Routes>
            <Route path="/" element={<Home searchQuery={searchQuery} />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/messages" element={<Messages />} />
          </Routes>
        </section>
      </main>
      <aside className="secondary-sidebar">
        <TrendPanel />
        <SuggestionPanel />
      </aside>
      {sidebarOpen && <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />}
    </div>
  );
}

export default App;
