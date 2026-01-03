"use client";

import { useEffect, useRef, useState } from 'react';
import { FiChevronDown, FiTrendingUp, FiUsers, FiHeart, FiActivity } from 'react-icons/fi';
import { DateRangePicker } from 'react-date-range';
import { format } from 'date-fns';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

const monthlyData = [
  { month: 'Jan', value: 8 },
  { month: 'Feb', value: 5 },
  { month: 'Mar', value: 12 },
  { month: 'Apr', value: 10 },
  { month: 'May', value: 9 },
  { month: 'Jun', value: 11 },
];

const statCards = [
  { title: 'Total Pets in Shelter', value: '128', change: '+2%', positive: true, gradient: 'from-[#6ee7b7]/35 via-[#34d399]/25 to-[#0ea5e9]/25', icon: <FiActivity /> },
  { title: 'Active Applications', value: '42', change: '-5%', positive: false, gradient: 'from-[#befae3]/60 via-[#a5f3fc]/40 to-[#60a5fa]/30', icon: <FiTrendingUp /> },
  { title: 'Adoptions This Month', value: '15', change: '+10%', positive: true, gradient: 'from-[#bbf7d0]/70 via-[#7dd3fc]/55 to-[#22c55e]/45', icon: <FiHeart /> },
  { title: 'New Users This Month', value: '89', change: '+8%', positive: true, gradient: 'from-[#c7d2fe]/50 via-[#7c3aed]/15 to-[#22c55e]/30', icon: <FiUsers /> },
];

export default function AdminDashboard() {
  const [dateOpen, setDateOpen] = useState(false);
  const [rangeValue, setRangeValue] = useState({
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    endDate: new Date(),
    key: 'selection',
  });
  const [pickerMonths, setPickerMonths] = useState(2);
  const popRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (popRef.current && !popRef.current.contains(e.target as Node)) {
        setDateOpen(false);
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  useEffect(() => {
    const setMonths = () => {
      setPickerMonths(window.innerWidth < 960 ? 1 : 2);
    };
    setMonths();
    window.addEventListener('resize', setMonths);
    return () => window.removeEventListener('resize', setMonths);
  }, []);

  return (
    <>
      <header className="relative z-30 border-b border-white/60 bg-white/85 backdrop-blur shadow-lg shadow-emerald-100/40">
        <div className="px-4 sm:px-6 lg:px-10 py-5">
          <div className="w-full max-w-[calc(100vw-2rem)] xl:max-w-[calc(100vw-18rem)] 2xl:max-w-6xl mx-auto flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-emerald-700 font-semibold">Overview</p>
              <h1 className="text-3xl font-black text-[#0f3526]">Admin Dashboard</h1>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative" ref={popRef}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setDateOpen((prev) => !prev);
                  }}
                  className="px-3 py-2 rounded-xl border border-[#dfe9e2] text-sm font-semibold text-[#0f3526] hover:border-[#0f5132] inline-flex items-center gap-2 bg-white/80 shadow-sm"
                >
                  {`${format(rangeValue.startDate, 'MMM d, yyyy')} - ${format(rangeValue.endDate, 'MMM d, yyyy')}`}
                  <FiChevronDown className={`${dateOpen ? 'rotate-180' : ''} transition`} />
                </button>
                {dateOpen && (
                  <div className="absolute right-0 mt-3 z-30 rounded-2xl bg-white/95 backdrop-blur shadow-2xl shadow-emerald-100/70 border border-white/70 max-w-[90vw] overflow-hidden">
                    <DateRangePicker
                      onChange={(item) => {
                        const { startDate, endDate } = item.selection;
                        if (startDate && endDate) {
                          setRangeValue({ startDate, endDate, key: 'selection' });
                        }
                      }}
                      moveRangeOnFirstSelection={false}
                      months={pickerMonths}
                      direction="horizontal"
                      ranges={[rangeValue]}
                      rangeColors={["#22c55e"]}
                    />
                  </div>
                )}
              </div>

              <button className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#16a34a] via-[#0ea5e9] to-[#22c55e] text-white text-sm font-semibold shadow-[0_10px_30px_-12px_rgba(16,185,129,0.8)] border border-emerald-200/60">
                Export Report
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6">
        <div className="w-full max-w-[calc(100vw-2rem)] xl:max-w-[calc(100vw-18rem)] 2xl:max-w-6xl mx-auto space-y-6">
            {/* Stat cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              {statCards.map((card) => (
                <div
                  key={card.title}
                  className="group relative overflow-hidden rounded-2xl bg-white/85 border border-white/70 shadow-lg shadow-emerald-100/60 p-5 transition transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-100/70"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-80`} />
                  <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-white/40 blur-2xl" />
                  <div className="relative flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm text-gray-700 font-semibold">{card.title}</p>
                      <p className="text-3xl font-black text-[#0f3526] mt-2 drop-shadow-sm">{card.value}</p>
                      <p className={`text-sm font-semibold mt-1 ${card.positive ? 'text-emerald-700' : 'text-rose-600'}`}>{card.change}</p>
                    </div>
                    <span className="h-11 w-11 rounded-2xl bg-white/80 border border-white/70 flex items-center justify-center text-[#0f5132] shadow-inner shadow-emerald-100/60">
                      {card.icon}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Trends and status */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
              <div className="xl:col-span-2 rounded-3xl bg-white/85 border border-white/60 shadow-xl shadow-emerald-100/60 p-5 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#e0f8ef]/80 via-[#d7f3ff]/60 to-white/70" />
                <div className="absolute top-6 right-6 h-14 w-14 rounded-full bg-gradient-to-br from-[#22c55e]/20 via-[#0ea5e9]/20 to-transparent blur-2xl" />
                <div className="relative flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-emerald-700 font-semibold">Trends</p>
                    <h2 className="text-lg font-bold text-[#0f3526]">Monthly Adoption Trends</h2>
                    <p className="text-3xl font-black text-[#0f3526]">156 <span className="text-sm text-emerald-700 font-semibold align-middle">+12.5% vs prev. 6 mos</span></p>
                  </div>
                </div>
                <div className="relative flex items-end gap-4 h-56">
                  {monthlyData.map((item) => (
                    <div key={item.month} className="flex-1 flex flex-col items-center gap-2">
                      <div
                        className="w-full rounded-t-2xl bg-gradient-to-t from-[#0ea5e9] via-[#22c55e] to-[#bbf7d0] shadow-md shadow-emerald-100/50"
                        style={{ height: `${(item.value / 14) * 100}%` }}
                      />
                      <span className="text-xs text-gray-700 font-semibold">{item.month}</span>
                    </div>
                  ))}
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-100 to-transparent" />
                </div>
              </div>

              <div className="rounded-3xl bg-white/85 border border-white/60 shadow-xl shadow-emerald-100/60 p-5 flex flex-col gap-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#e0f8ef]/70 via-[#f0fdf4]/70 to-white/60" />
                <div className="relative flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[#0f3526]">Current Pet Status</h3>
                  <span className="text-xs text-emerald-700 font-semibold bg-emerald-50/80 px-2 py-1 rounded-full border border-emerald-100">Live</span>
                </div>
                <div className="relative flex items-center justify-between gap-4">
                  <div className="relative h-40 w-40">
                    <svg viewBox="0 0 36 36" className="h-full w-full">
                      <circle cx="18" cy="18" r="16" fill="none" stroke="#e5e7eb" strokeWidth="3" />
                      <circle cx="18" cy="18" r="16" fill="none" stroke="#22c55e" strokeWidth="3" strokeDasharray="28 100" strokeLinecap="round" />
                      <circle cx="18" cy="18" r="16" fill="none" stroke="#0ea5e9" strokeWidth="3" strokeDasharray="22 100" strokeDashoffset="-30" strokeLinecap="round" />
                      <circle cx="18" cy="18" r="16" fill="none" stroke="#a3e635" strokeWidth="3" strokeDasharray="12 100" strokeDashoffset="-52" strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <p className="text-2xl font-black text-[#0f3526]">128</p>
                      <p className="text-xs text-gray-700">Total Pets</p>
                    </div>
                  </div>
                  <div className="relative text-sm space-y-2 w-full">
                    <div className="flex items-center gap-2 text-gray-800"><span className="h-3 w-3 rounded-full bg-[#22c55e]" /> Available <span className="ml-auto text-gray-600">83</span></div>
                    <div className="flex items-center gap-2 text-gray-800"><span className="h-3 w-3 rounded-full bg-[#0ea5e9]" /> In Foster Care <span className="ml-auto text-gray-600">32</span></div>
                    <div className="flex items-center gap-2 text-gray-800"><span className="h-3 w-3 rounded-full bg-[#a3e635]" /> Medical Hold <span className="ml-auto text-gray-600">13</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent applications */}
            <div className="rounded-3xl bg-white/85 border border-white/60 shadow-xl shadow-emerald-100/60 p-5 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#e0f8ef]/70 via-white to-[#dff4ea]/70" />
              <div className="absolute top-4 right-8 h-12 w-12 rounded-full bg-gradient-to-br from-[#0ea5e9]/20 via-[#22c55e]/20 to-transparent blur-2xl" />
              <div className="relative flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-[#0f3526]">Recent Applications</h3>
                <span className="text-xs text-emerald-700 font-semibold bg-emerald-50/90 px-3 py-1 rounded-full border border-emerald-100">Updated</span>
              </div>
              <div className="relative overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="text-gray-700 bg-white/80 backdrop-blur">
                    <tr>
                      {['Applicant Name','Pet Name','Submission Date','Status',''].map((head) => (
                        <th key={head} className="px-4 py-2 text-left font-semibold uppercase text-xs tracking-wide">{head}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#edf3ef]">
                    {[
                      { applicant: 'Jane Cooper', pet: 'Buddy', date: 'Jan 20, 2024', status: 'Approved' },
                      { applicant: 'John Smith', pet: 'Lucy', date: 'Jan 19, 2024', status: 'Pending' },
                      { applicant: 'Emily White', pet: 'Max', date: 'Jan 18, 2024', status: 'Approved' },
                      { applicant: 'Michael Brown', pet: 'Rocky', date: 'Jan 17, 2024', status: 'Rejected' },
                    ].map((row) => (
                      <tr key={row.applicant} className="hover:bg-[#f3fbf7]/80 transition">
                        <td className="px-4 py-3 text-gray-900 font-semibold">{row.applicant}</td>
                        <td className="px-4 py-3 text-gray-700">{row.pet}</td>
                        <td className="px-4 py-3 text-gray-600">{row.date}</td>
                        <td className="px-4 py-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${row.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : row.status === 'Pending' ? 'bg-amber-50 text-amber-700 border border-amber-100' : 'bg-rose-50 text-rose-700 border border-rose-100'}`}>{row.status}</span>
                        </td>
                        <td className="px-4 py-3 text-[#0f5132] font-semibold cursor-pointer">View</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
    </>
  );
}
