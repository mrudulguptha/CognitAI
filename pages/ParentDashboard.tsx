
import React from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { DUMMY_CHART_DATA } from '../constants';

const ParentDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-inter">
      {/* Sidebar Nav */}
      <div className="flex flex-col md:flex-row min-h-screen">
        <aside className="w-full md:w-64 bg-slate-900 text-white p-6">
          <Link to="/" className="text-xl font-bold flex items-center gap-2 mb-12">
            <span className="text-2xl">🌟</span> CognitAI Parent
          </Link>
          <nav className="space-y-4">
            <a href="#" className="block p-3 bg-slate-800 rounded-lg text-indigo-400 font-bold">Overview</a>
            <a href="#" className="block p-3 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors">Learning Path</a>
            <a href="#" className="block p-3 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors">Safety Logs</a>
            <a href="#" className="block p-3 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors">Settings</a>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 md:p-12 overflow-y-auto">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Weekly Progress</h1>
              <p className="text-slate-500">Insights for Leo's learning journey</p>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 font-semibold shadow-sm">Last 7 Days</button>
              <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-semibold shadow-lg shadow-indigo-100">Export Report</button>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Stats Cards */}
            <div className="lg:col-span-2 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Vocabulary Growth</p>
                  <p className="text-3xl font-bold text-indigo-600">+12%</p>
                  <p className="text-xs text-green-500 mt-1">↑ 45 new words this week</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Engagement</p>
                  <p className="text-3xl font-bold text-amber-500">8.4 hrs</p>
                  <p className="text-xs text-slate-400 mt-1">Balanced screen time</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Social Emotion</p>
                  <p className="text-3xl font-bold text-emerald-600">Stable</p>
                  <p className="text-xs text-emerald-500 mt-1">92% Positive sentiment</p>
                </div>
              </div>

              {/* Line Chart */}
              <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                <h3 className="text-lg font-bold mb-6 text-slate-800">Vocabulary Acquisition (Daily)</h3>
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={DUMMY_CHART_DATA.vocabulary}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      <Line type="monotone" dataKey="words" stroke="#6366F1" strokeWidth={4} dot={{ r: 6, fill: '#6366F1' }} activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* AI Insights Sidebar */}
            <div className="space-y-8">
              <div className="bg-indigo-900 text-white p-8 rounded-3xl shadow-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span>🧠</span> AI Insight
                </h3>
                <p className="text-indigo-100 leading-relaxed">
                  "Leo has shown a strong interest in marine life stories this week. His vocabulary in the 'Science' category has increased by 15%. Consider exploring the local aquarium this weekend!"
                </p>
                <div className="mt-6 pt-6 border-t border-indigo-800">
                  <p className="text-sm font-bold text-indigo-300 uppercase tracking-tighter mb-2">Recommended Next Step</p>
                  <p className="text-white text-sm">Activate 'Oceans & Coral' theme in Game Mode.</p>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                <h3 className="text-lg font-bold mb-6 text-slate-800">Activity Breakdown</h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={DUMMY_CHART_DATA.emotions}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {DUMMY_CHART_DATA.emotions.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ParentDashboard;
