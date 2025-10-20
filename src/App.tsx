import { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Search, Filter, Download, Settings, Bell, User, LogOut, TrendingUp, Users, Mail, Eye, Zap } from 'lucide-react';
import './index.css';

interface Lead {
  id: number;
  name: string;
  email: string;
  source: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted';
  score: number;
  createdAt: string;
  lastContact: string;
}

interface DashboardStats {
  totalLeads: number;
  conversionRate: number;
  avgScore: number;
  thisMonthLeads: number;
}

// Mock Data
const mockLeads: Lead[] = [
  { id: 1, name: 'Anna Schmidt', email: 'anna@example.com', source: 'Landing Page', status: 'qualified', score: 85, createdAt: '2025-01-15', lastContact: '2025-01-18' },
  { id: 2, name: 'Michael Weber', email: 'michael@example.com', source: 'Quiz', status: 'converted', score: 92, createdAt: '2025-01-14', lastContact: '2025-01-17' },
  { id: 3, name: 'Sarah Müller', email: 'sarah@example.com', source: 'LinkedIn', status: 'contacted', score: 72, createdAt: '2025-01-13', lastContact: '2025-01-16' },
  { id: 4, name: 'Thomas Klein', email: 'thomas@example.com', source: 'Landing Page', status: 'new', score: 65, createdAt: '2025-01-12', lastContact: '2025-01-12' },
  { id: 5, name: 'Julia Fischer', email: 'julia@example.com', source: 'Quiz', status: 'qualified', score: 88, createdAt: '2025-01-11', lastContact: '2025-01-15' },
];

const chartData = [
  { name: 'Jan', leads: 45, conversions: 12, revenue: 4800 },
  { name: 'Feb', leads: 52, conversions: 15, revenue: 5200 },
  { name: 'Mar', leads: 48, conversions: 14, revenue: 4900 },
  { name: 'Apr', leads: 61, conversions: 18, revenue: 6100 },
  { name: 'May', leads: 55, conversions: 16, revenue: 5500 },
  { name: 'Jun', leads: 67, conversions: 20, revenue: 6700 },
];

const sourceData = [
  { name: 'Landing Page', value: 35 },
  { name: 'Quiz', value: 28 },
  { name: 'LinkedIn', value: 22 },
  { name: 'Email', value: 15 },
];

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'new': return 'bg-blue-100 text-blue-800';
    case 'contacted': return 'bg-yellow-100 text-yellow-800';
    case 'qualified': return 'bg-purple-100 text-purple-800';
    case 'converted': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getStatusLabel = (status: string) => {
  const labels: { [key: string]: string } = {
    new: 'Neu',
    contacted: 'Kontaktiert',
    qualified: 'Qualifiziert',
    converted: 'Konvertiert'
  };
  return labels[status] || status;
};

export default function App() {
  const [leads, setLeads] = useState<Lead[]>(mockLeads);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats: DashboardStats = {
    totalLeads: leads.length,
    conversionRate: 28,
    avgScore: Math.round(leads.reduce((sum, l) => sum + l.score, 0) / leads.length),
    thisMonthLeads: 12
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gray-900 text-white transition-all duration-300 flex flex-col`}>
        <div className="p-6 border-b border-gray-800">
          <h1 className={`text-2xl font-bold ${!sidebarOpen && 'text-center'}`}>
            {sidebarOpen ? '📊 LeadHub' : '📊'}
          </h1>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {[
            { icon: '📈', label: 'Dashboard', active: true },
            { icon: '👥', label: 'Leads' },
            { icon: '📧', label: 'Kampagnen' },
            { icon: '📊', label: 'Analytics' },
            { icon: '⚙️', label: 'Einstellungen' },
          ].map((item, i) => (
            <button
              key={i}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                item.active ? 'bg-blue-600' : 'hover:bg-gray-800'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition">
            <User className="w-5 h-5" />
            {sidebarOpen && <span>Profil</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="px-8 py-4 flex justify-between items-center">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
              <p className="text-gray-600 text-sm">Willkommen zurück! Hier ist dein Lead-Überblick.</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                <Bell className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full"></div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            {[
              { icon: Users, label: 'Gesamt Leads', value: stats.totalLeads, change: '+12%' },
              { icon: TrendingUp, label: 'Konversionsrate', value: `${stats.conversionRate}%`, change: '+5%' },
              { icon: Zap, label: 'Durchschn. Score', value: stats.avgScore, change: '+8%' },
              { icon: Mail, label: 'Diesen Monat', value: stats.thisMonthLeads, change: '+3%' },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition">
                  <div className="flex items-center justify-between mb-4">
                    <Icon className="w-8 h-8 text-blue-600" />
                    <span className="text-green-600 text-sm font-semibold">{stat.change}</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
              );
            })}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            {/* Line Chart */}
            <div className="col-span-2 bg-white rounded-lg p-6 border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Leads & Konversionen (6 Monate)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="leads" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
                  <Line type="monotone" dataKey="conversions" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Lead-Quellen</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={sourceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {sourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Leads Table */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Letzte Leads</h3>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                  <Download className="w-4 h-4" />
                  Exportieren
                </button>
              </div>

              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Nach Name oder Email suchen..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
              </div>

              <div className="flex gap-2 mt-4">
                {['all', 'new', 'contacted', 'qualified', 'converted'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-4 py-2 rounded-lg transition ${
                      statusFilter === status
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {status === 'all' ? 'Alle' : getStatusLabel(status)}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Name</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Email</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Quelle</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Score</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Erstellt</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Aktion</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.map((lead) => (
                    <tr key={lead.id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                      <td className="px-6 py-4 text-sm text-gray-900 font-medium">{lead.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{lead.email}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{lead.source}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(lead.status)}`}>
                          {getStatusLabel(lead.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${lead.score}%` }}
                            ></div>
                          </div>
                          <span className="text-gray-900 font-semibold">{lead.score}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{lead.createdAt}</td>
                      <td className="px-6 py-4 text-sm">
                        <button className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-between items-center">
              <p className="text-sm text-gray-600">
                Zeige {filteredLeads.length} von {leads.length} Leads
              </p>
              <div className="flex gap-2">
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">Zurück</button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">Weiter</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

