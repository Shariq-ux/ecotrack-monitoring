import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Zap, TrendingUp, TrendingDown, Clock, Building2, AlertCircle, Settings, Bell, User, LogOut, Home, BarChart3, Wifi, WifiOff, Download, Filter, Calendar, DollarSign, Activity } from 'lucide-react';

const EcoTrackMonitoring = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedRoom, setSelectedRoom] = useState('all');
  const [timeRange, setTimeRange] = useState('today');

  useEffect(() => {
  setCurrentTime(new Date());
}, []);

  // Real-time data
  const realTimeData = [
    { time: '10:00', usage: 45, cost: 360 },
    { time: '10:15', usage: 52, cost: 416 },
    { time: '10:30', usage: 48, cost: 384 },
    { time: '10:45', usage: 61, cost: 488 },
    { time: '11:00', usage: 58, cost: 464 },
    { time: '11:15', usage: 65, cost: 520 },
    { time: '11:30', usage: 72, cost: 576 },
    { time: '11:45', usage: 68, cost: 544 },
  ];

  // Devices list with status
  const devices = [
    { id: 1, name: 'Lab 1 - Computer Bank A', room: 'Lab 1', status: 'online', power: 2.4, avgUsage: 18.5 },
    { id: 2, name: 'Lab 1 - AC Unit', room: 'Lab 1', status: 'online', power: 3.2, avgUsage: 24.8 },
    { id: 3, name: 'Classroom A - Lights', room: 'Classroom A', status: 'online', power: 0.8, avgUsage: 6.2 },
    { id: 4, name: 'Classroom A - Projector', room: 'Classroom A', status: 'offline', power: 0.0, avgUsage: 1.5 },
    { id: 5, name: 'Library - AC System', room: 'Library', status: 'online', power: 2.8, avgUsage: 21.3 },
    { id: 6, name: 'Lab 2 - Equipment', room: 'Lab 2', status: 'online', power: 4.1, avgUsage: 32.6 },
    { id: 7, name: 'Cafeteria - Refrigerators', room: 'Cafeteria', status: 'online', power: 1.9, avgUsage: 15.2 },
    { id: 8, name: 'Office - Computers', room: 'Office', status: 'online', power: 1.2, avgUsage: 9.4 },
  ];

  // Room data
  const roomData = [
    { name: 'Classroom A', consumption: 245, cost: 1960, devices: 8, peak: 32 },
    { name: 'Lab 1', consumption: 520, cost: 4160, devices: 15, peak: 68 },
    { name: 'Lab 2', consumption: 480, cost: 3840, devices: 12, peak: 62 },
    { name: 'Library', consumption: 180, cost: 1440, devices: 6, peak: 24 },
    { name: 'Cafeteria', consumption: 320, cost: 2560, devices: 10, peak: 42 },
    { name: 'Office', consumption: 156, cost: 1248, devices: 7, peak: 21 },
  ];

  // Device breakdown
  const deviceBreakdown = [
    { name: 'Computers', value: 35, color: '#3b82f6', kWh: 612 },
    { name: 'Lighting', value: 25, color: '#10b981', kWh: 437 },
    { name: 'AC Units', value: 30, color: '#f59e0b', kWh: 524 },
    { name: 'Equipment', value: 10, color: '#8b5cf6', kWh: 175 },
  ];

  // Hourly pattern
  const hourlyPattern = [
    { hour: '12 AM', usage: 12 }, { hour: '1 AM', usage: 10 }, { hour: '2 AM', usage: 8 },
    { hour: '3 AM', usage: 8 }, { hour: '4 AM', usage: 9 }, { hour: '5 AM', usage: 11 },
    { hour: '6 AM', usage: 15 }, { hour: '7 AM', usage: 25 }, { hour: '8 AM', usage: 45 },
    { hour: '9 AM', usage: 62 }, { hour: '10 AM', usage: 68 }, { hour: '11 AM', usage: 72 },
    { hour: '12 PM', usage: 75 }, { hour: '1 PM', usage: 82 }, { hour: '2 PM', usage: 88 },
    { hour: '3 PM', usage: 85 }, { hour: '4 PM', usage: 78 }, { hour: '5 PM', usage: 65 },
    { hour: '6 PM', usage: 45 }, { hour: '7 PM', usage: 32 }, { hour: '8 PM', usage: 28 },
    { hour: '9 PM', usage: 22 }, { hour: '10 PM', usage: 18 }, { hour: '11 PM', usage: 14 },
  ];

  // Weekly comparison
  const weeklyData = [
    { day: 'Mon', current: 1245, previous: 1380 },
    { day: 'Tue', current: 1320, previous: 1420 },
    { day: 'Wed', current: 1180, previous: 1350 },
    { day: 'Thu', current: 1290, previous: 1400 },
    { day: 'Fri', current: 1150, previous: 1290 },
    { day: 'Sat', current: 680, previous: 820 },
    { day: 'Sun', current: 520, previous: 650 },
  ];

  // Alerts
  const alerts = [
    { id: 1, type: 'warning', room: 'Lab 1', message: 'Consuming 15% above average', time: '5 min ago' },
    { id: 2, type: 'info', room: 'Classroom A', message: 'Projector offline for 2 hours', time: '2 hours ago' },
    { id: 3, type: 'success', room: 'Library', message: 'Energy savings: 12% vs yesterday', time: '3 hours ago' },
  ];

  const totalConsumption = roomData.reduce((sum, room) => sum + room.consumption, 0);
  const totalCost = roomData.reduce((sum, room) => sum + room.cost, 0);
  const onlineDevices = devices.filter(d => d.status === 'online').length;
  const currentPower = devices.reduce((sum, d) => sum + d.power, 0);

  // Navigation
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home className="w-5 h-5" /> },
    { id: 'devices', label: 'Devices', icon: <Zap className="w-5 h-5" /> },
    { id: 'rooms', label: 'Rooms', icon: <Building2 className="w-5 h-5" /> },
    { id: 'reports', label: 'Reports', icon: <BarChart3 className="w-5 h-5" /> },
  ];

  // Dashboard Page
  const DashboardPage = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-400 text-sm">Current Power</p>
            <Activity className="w-5 h-5 text-yellow-500" />
          </div>
          <p className="text-3xl font-bold">{currentPower.toFixed(1)} <span className="text-lg text-slate-400">kW</span></p>
          <p className="text-green-500 text-sm mt-1">↓ 12% from last hour</p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-400 text-sm">Today's Usage</p>
            <TrendingUp className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-3xl font-bold">{totalConsumption} <span className="text-lg text-slate-400">kWh</span></p>
          <p className="text-slate-400 text-sm mt-1">₹{totalCost.toLocaleString()}</p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-400 text-sm">Active Devices</p>
            <Wifi className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-3xl font-bold">{onlineDevices}<span className="text-lg text-slate-400">/{devices.length}</span></p>
          <p className="text-slate-400 text-sm mt-1">{devices.length - onlineDevices} offline</p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-400 text-sm">Savings vs Last Week</p>
            <TrendingDown className="w-5 h-5 text-purple-500" />
          </div>
          <p className="text-3xl font-bold text-green-400">18%</p>
          <p className="text-slate-400 text-sm mt-1">₹2,340 saved</p>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Live Power Usage
            </h2>
            <select className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-1 text-sm">
              <option>Last 2 hours</option>
              <option>Last 4 hours</option>
              <option>Last 8 hours</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={realTimeData}>
              <defs>
                <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                labelStyle={{ color: '#94a3b8' }}
              />
              <Area 
                type="monotone" 
                dataKey="usage" 
                stroke="#10b981" 
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorUsage)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4">Device Type Breakdown</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={deviceBreakdown}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={5}
                dataKey="value"
              >
                {deviceBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-3 mt-4">
            {deviceBreakdown.map((device, idx) => (
              <div key={idx} className="flex items-center justify-between gap-2 bg-slate-900/50 rounded-lg p-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: device.color }}></div>
                  <span className="text-sm text-slate-300">{device.name}</span>
                </div>
                <span className="text-sm font-semibold">{device.kWh} kWh</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4">24-Hour Usage Pattern</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hourlyPattern}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="hour" stroke="#94a3b8" angle={-45} textAnchor="end" height={80} interval={2} />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
              />
              <Bar dataKey="usage" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4">Weekly Comparison</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="day" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
              />
              <Legend />
              <Bar dataKey="current" fill="#10b981" name="This Week" radius={[8, 8, 0, 0]} />
              <Bar dataKey="previous" fill="#64748b" name="Last Week" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Alerts */}
      <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
        <h2 className="text-xl font-semibold mb-4">Recent Alerts</h2>
        <div className="space-y-3">
          {alerts.map(alert => (
            <div key={alert.id} className={`p-4 rounded-lg border flex items-start gap-3 ${
              alert.type === 'warning' ? 'bg-orange-500/10 border-orange-500/30' :
              alert.type === 'info' ? 'bg-blue-500/10 border-blue-500/30' :
              'bg-green-500/10 border-green-500/30'
            }`}>
              <AlertCircle className={`w-5 h-5 flex-shrink-0 ${
                alert.type === 'warning' ? 'text-orange-500' :
                alert.type === 'info' ? 'text-blue-500' :
                'text-green-500'
              }`} />
              <div className="flex-1">
                <p className="font-semibold">{alert.room}</p>
                <p className="text-sm text-slate-300">{alert.message}</p>
              </div>
              <span className="text-xs text-slate-400">{alert.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Devices Page
  const DevicesPage = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Device Management</h1>
        <div className="flex gap-3">
          <select className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2">
            <option>All Rooms</option>
            {roomData.map(room => <option key={room.name}>{room.name}</option>)}
          </select>
          <select className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2">
            <option>All Status</option>
            <option>Online</option>
            <option>Offline</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4">
        {devices.map(device => (
          <div key={device.id} className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                device.status === 'online' ? 'bg-green-500/20 text-green-500' : 'bg-slate-700 text-slate-400'
              }`}>
                {device.status === 'online' ? <Wifi className="w-6 h-6" /> : <WifiOff className="w-6 h-6" />}
              </div>
              <div>
                <p className="font-semibold">{device.name}</p>
                <p className="text-sm text-slate-400">{device.room}</p>
              </div>
            </div>
            <div className="flex items-center gap-8">
              <div className="text-right">
                <p className="text-sm text-slate-400">Current Power</p>
                <p className="text-xl font-bold">{device.power} kW</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-400">Avg Daily</p>
                <p className="text-xl font-bold">{device.avgUsage} kWh</p>
              </div>
              <button className="bg-slate-700 hover:bg-slate-600 p-2 rounded-lg transition">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Rooms Page
  const RoomsPage = () => (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Room-wise Analysis</h1>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roomData.map(room => (
          <div key={room.name} className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700 hover:border-green-500/50 transition">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">{room.name}</h3>
              <Building2 className="w-6 h-6 text-green-400" />
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-400">Total Usage</span>
                <span className="font-semibold">{room.consumption} kWh</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Cost Today</span>
                <span className="font-semibold">₹{room.cost}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Devices</span>
                <span className="font-semibold">{room.devices} active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Peak Power</span>
                <span className="font-semibold">{room.peak} kW</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-700">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">vs Yesterday</span>
                <span className="text-green-500">↓ 8%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Reports Page
  const ReportsPage = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Energy Reports</h1>
        <button className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition">
          <Download className="w-5 h-5" /> Export Report
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <button className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700 hover:border-green-500/50 transition text-left">
          <Calendar className="w-6 h-6 text-green-400 mb-2" />
          <p className="font-semibold">Daily Report</p>
          <p className="text-sm text-slate-400">View today's consumption</p>
        </button>
        <button className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700 hover:border-green-500/50 transition text-left">
          <BarChart3 className="w-6 h-6 text-blue-400 mb-2" />
          <p className="font-semibold">Weekly Summary</p>
          <p className="text-sm text-slate-400">7-day analysis</p>
        </button>
        <button className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700 hover:border-green-500/50 transition text-left">
          <DollarSign className="w-6 h-6 text-purple-400 mb-2" />
          <p className="font-semibold">Cost Analysis</p>
          <p className="text-sm text-slate-400">Billing breakdown</p>
        </button>
      </div>

      <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
        <h2 className="text-xl font-semibold mb-4">Monthly Overview</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={roomData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
            />
            <Legend />
            <Bar dataKey="consumption" fill="#3b82f6" name="Consumption (kWh)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-slate-900/95 backdrop-blur border-r border-slate-800 p-6">
       <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
  <div className="bg-green-500 p-2 rounded-lg">
    <Zap className="w-6 h-6" />
  </div>
  <span className="text-xl font-bold">EcoTrack</span>
</div>

        <nav className="space-y-2">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                activePage === item.id
                  ? 'bg-green-500 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-6 right-6 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition">
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">{navItems.find(i => i.id === activePage)?.label}</h1>
            <p className="text-slate-400">{currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-slate-400">Current Time</p>
              <p className="text-xl font-mono">{currentTime.toLocaleTimeString()}</p>
            </div>
            <button className="bg-slate-800 hover:bg-slate-700 p-3 rounded-lg transition relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="bg-slate-800 hover:bg-slate-700 p-3 rounded-lg transition">
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Page Content */}
        {activePage === 'dashboard' && <DashboardPage />}
        {activePage === 'devices' && <DevicesPage />}
        {activePage === 'rooms' && <RoomsPage />}
        {activePage === 'reports' && <ReportsPage />}
      </div>
    </div>
  );
};

export default EcoTrackMonitoring;