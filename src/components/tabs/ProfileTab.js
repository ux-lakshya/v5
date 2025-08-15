import React from 'react';
import { User, Building2, MapPin, DollarSign, Calendar, TrendingUp, Phone, Mail, Users, CalendarDays, Shield, Info, Lock } from 'lucide-react';

// Mock Equifax data (replace with real API calls)
const mockCreditData = {
  scoreSnapshot: {
    model: "VantageScore 3.0 (mock)",
    score: 732,
    rangeMin: 300,
    rangeMax: 850,
    percentile: 78,
    reasonCodes: ["High revolving utilization", "Shorter account age"],
    pulledAt: "2025-08-13T13:05:00Z",
  },
  scoreTrend: [
    { month: "Sep", score: 705 },
    { month: "Oct", score: 709 },
    { month: "Nov", score: 714 },
    { month: "Dec", score: 720 },
    { month: "Jan", score: 724 },
    { month: "Feb", score: 727 },
    { month: "Mar", score: 730 },
    { month: "Apr", score: 735 },
    { month: "May", score: 733 },
    { month: "Jun", score: 736 },
    { month: "Jul", score: 734 },
    { month: "Aug", score: 732 },
  ],
  utilizationSeries: [
    { month: "Mar", utilizationPct: 41 },
    { month: "Apr", utilizationPct: 39 },
    { month: "May", utilizationPct: 36 },
    { month: "Jun", utilizationPct: 33 },
    { month: "Jul", utilizationPct: 31 },
    { month: "Aug", utilizationPct: 29 },
  ],
  debtMix: [
    { type: "Credit Card", balance: 8200, color: "#3b82f6" },
    { type: "Auto", balance: 12400, color: "#10b981" },
    { type: "Mortgage", balance: 218000, color: "#f59e0b" },
    { type: "Student", balance: 0, color: "#8b5cf6" },
    { type: "Personal", balance: 2500, color: "#ef4444" },
  ],
  delinqBuckets: [
    { month: "Mar", d30: 1, d60: 0, d90: 0 },
    { month: "Apr", d30: 0, d60: 0, d90: 0 },
    { month: "May", d30: 0, d60: 0, d90: 0 },
    { month: "Jun", d30: 1, d60: 0, d90: 0 },
    { month: "Jul", d30: 0, d60: 0, d90: 0 },
    { month: "Aug", d30: 0, d60: 0, d90: 0 },
  ],
  inquiries: [
    { date: "2025-03-18", type: "Auto Loan", hard: true },
    { date: "2025-07-01", type: "Credit Card", hard: true },
  ],
};

// Radial gauge for credit score
function ScoreGauge({ value, min = 300, max = 850 }) {
  const pct = (value - min) / (max - min);
  const angle = pct * 180; // semicircle
  return (
    <div className="relative h-40 w-full overflow-hidden">
      <svg viewBox="0 0 200 120" className="w-full h-full">
        <defs>
          <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444"/>
            <stop offset="50%" stopColor="#f59e0b"/>
            <stop offset="100%" stopColor="#22c55e"/>
          </linearGradient>
        </defs>
        <path d="M10 110 A90 90 0 0 1 190 110" fill="none" stroke="url(#g)" strokeWidth="18" strokeLinecap="round"/>
        {/* tick marks */}
        {Array.from({ length: 7 }).map((_, i) => {
          const a = Math.PI - (i / 6) * Math.PI;
          const x1 = 100 + Math.cos(a) * 72;
          const y1 = 110 - Math.sin(a) * 72;
          const x2 = 100 + Math.cos(a) * 82;
          const y2 = 110 - Math.sin(a) * 82;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94a3b8" strokeWidth="2"/>;
        })}
        {/* needle */}
        <g transform={`rotate(${angle - 90} 100 110)`}>
          <line x1="100" y1="110" x2="100" y2="30" stroke="#111827" strokeWidth="3"/>
          <circle cx="100" cy="110" r="5" fill="#111827"/>
        </g>
        <text x="100" y="115" textAnchor="middle" className="fill-slate-600" fontSize="10">{min}</text>
        <text x="180" y="115" textAnchor="middle" className="fill-slate-600" fontSize="10">{max}</text>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
        <div className="text-4xl font-bold">{value}</div>
        <div className="text-xs text-muted-foreground">Credit Score</div>
      </div>
    </div>
  );
}

// Pie Chart for debt composition
function DebtPieChart({ data, showLegend = true }) {
  const total = data.reduce((sum, item) => sum + item.balance, 0);
  let currentAngle = 0;
  
  return (
    <div className="relative w-full h-56">
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {data.map((item, index) => {
          if (item.balance === 0) return null;
          
          const percentage = (item.balance / total) * 100;
          const angle = (percentage / 100) * 360;
          const startAngle = currentAngle;
          const endAngle = currentAngle + angle;
          
          const x1 = 100 + Math.cos((startAngle - 90) * Math.PI / 180) * 80;
          const y1 = 100 + Math.sin((startAngle - 90) * Math.PI / 180) * 80;
          const x2 = 100 + Math.cos((endAngle - 90) * Math.PI / 180) * 80;
          const y2 = 100 + Math.sin((endAngle - 90) * Math.PI / 180) * 80;
          
          const largeArcFlag = angle > 180 ? 1 : 0;
          
          const pathData = [
            `M 100 100`,
            `L ${x1} ${y1}`,
            `A 80 80 0 ${largeArcFlag} 1 ${x2} ${y2}`,
            'Z'
          ].join(' ');
          
          currentAngle += angle;
          
          return (
            <path
              key={index}
              d={pathData}
              fill={item.color}
              stroke="#fff"
              strokeWidth="2"
            />
          );
        })}
        {/* Center circle for total */}
        <circle cx="100" cy="100" r="30" fill="white" stroke="#e5e7eb" strokeWidth="2"/>
        <text x="100" y="95" textAnchor="middle" className="fill-gray-700" fontSize="12" fontWeight="bold">
          Total
        </text>
        <text x="100" y="110" textAnchor="middle" className="fill-gray-700" fontSize="10">
          ${total.toLocaleString()}
        </text>
      </svg>
      
      {showLegend && (
        <div className="mt-6 space-y-2">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-3 text-sm">
              <div 
                className="w-3 h-3 rounded-full flex-shrink-0" 
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="text-gray-600 min-w-[80px]">{item.type}:</span>
              <span className="font-medium min-w-[70px]">${item.balance.toLocaleString()}</span>
              <span className="text-gray-500 min-w-[50px]">({((item.balance / total) * 100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// KPI component for credit insights
const CreditKpi = ({ label, value, sub }) => (
  <div className="flex flex-col">
    <span className="text-sm text-muted-foreground">{label}</span>
    <span className="text-2xl font-semibold leading-none">{value}</span>
    {sub ? <span className="text-xs text-muted-foreground mt-1">{sub}</span> : null}
  </div>
);

const ProfileTab = ({ restaurant }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getRiskColor = (creditScore) => {
    if (creditScore >= 750) return 'text-green-600 bg-green-100';
    if (creditScore >= 700) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getProgressPercentage = () => {
    return ((restaurant.loan.amountPaid / restaurant.loan.amount) * 100).toFixed(1);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Left Column */}
      <div className="space-y-6">
        {/* Owner Information */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <User className="h-6 w-6 text-primary-600" />
            <h3 className="text-lg font-semibold text-gray-900">Owner Information</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <p className="mt-1 text-lg text-gray-900">{restaurant.owner.name}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Business Founded</label>
                <div className="mt-1 flex items-center space-x-2">
                  <CalendarDays className="h-4 w-4 text-gray-400" />
                  <span className="text-lg text-gray-900">{restaurant.business.founded}</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Credit Score</label>
                <div className="mt-1 flex items-center space-x-2">
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${getRiskColor(restaurant.owner.creditScore)}`}>
                    {restaurant.owner.creditScore}
                  </span>
                  <span className="text-sm text-gray-500">
                    {restaurant.owner.creditScore >= 750 ? 'Excellent' : 
                     restaurant.owner.creditScore >= 700 ? 'Good' : 'Fair'}
                  </span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <div className="mt-1 flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <a href={`mailto:${restaurant.owner.email}`} className="text-primary-600 hover:text-primary-700">
                    {restaurant.owner.email}
                  </a>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <div className="mt-1 flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <a href={`tel:${restaurant.owner.phone}`} className="text-primary-600 hover:text-primary-700">
                    {restaurant.owner.phone}
                  </a>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center items-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center">
                <User className="w-16 h-16 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Business Information */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Building2 className="h-6 w-6 text-primary-600" />
              <h3 className="text-lg font-semibold text-gray-900">Business Information</h3>
            </div>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">Data from: Equifax One View</span>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <p className="mt-1 text-gray-900 leading-relaxed">{restaurant.business.description}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Address</label>
              <div className="mt-1 flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-gray-900">{restaurant.business.address}</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Repayment Progress</label>
              <div className="mt-2">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${getProgressPercentage()}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Credit Insights */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <Shield className="h-6 w-6 text-primary-600" />
            <h3 className="text-lg font-semibold text-gray-900">Credit Insights</h3>
          </div>
          
          <div className="space-y-4">
            {/* Credit Score Gauge */}
            <div>
              <ScoreGauge value={restaurant.owner.creditScore} min={300} max={850} />
              <div className="mt-4 grid grid-cols-2 gap-4">
                <CreditKpi label="Score" value={restaurant.owner.creditScore} />
                <CreditKpi label="Percentile" value={`${mockCreditData.scoreSnapshot.percentile}th`} />
              </div>
            </div>
            
            {/* Score Details */}
            <div>
              <h4 className="text-base font-medium mb-3">Score Details</h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Model</label>
                  <p className="mt-1 text-sm text-gray-900">{mockCreditData.scoreSnapshot.model}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Reason Codes</label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {mockCreditData.scoreSnapshot.reasonCodes.map((code, index) => (
                      <span key={index} className="px-3 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                        {code}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Last Pulled</label>
                  <p className="mt-1 text-sm text-gray-900">{new Date(mockCreditData.scoreSnapshot.pulledAt).toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column */}
      <div className="space-y-6">
        {/* Debt Composition */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <DollarSign className="h-6 w-6 text-primary-600" />
              <h3 className="text-lg font-semibold text-gray-900">Debt Composition</h3>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            </button>
          </div>
          
          <div className="space-y-4">
            {/* Legend */}
            <div className="space-y-3">
              {mockCreditData.debtMix.map((item, index) => (
                <div key={index} className="flex items-center gap-3 text-sm">
                  <div 
                    className="w-3 h-3 rounded-full flex-shrink-0" 
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-gray-600 min-w-[100px]">{item.type}</span>
                  <span className="text-gray-500">({((item.balance / mockCreditData.debtMix.reduce((sum, i) => sum + i.balance, 0)) * 100).toFixed(0)}%)</span>
                </div>
              ))}
            </div>
            
            {/* Donut Chart */}
            <div className="flex justify-center">
              <DebtPieChart data={mockCreditData.debtMix} showLegend={false} />
            </div>
          </div>
        </div>

        {/* Overall Credit Repayment History */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <TrendingUp className="h-6 w-6 text-primary-600" />
            <h3 className="text-lg font-semibold text-gray-900">Overall Credit Repayment History</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">15 plus days late</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-orange-600">2</span>
                <span className="text-sm text-orange-600 underline cursor-pointer">See Details</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">30 plus days late</span>
              <span className="text-sm font-medium">0</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">60 plus days late</span>
              <span className="text-sm font-medium">0</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">90 plus days late</span>
              <span className="text-sm font-medium">0</span>
            </div>
          </div>
        </div>

        {/* Recent Credit Inquiries */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <Info className="h-6 w-6 text-primary-600" />
            <h3 className="text-lg font-semibold text-gray-900">Recent Credit Inquiries</h3>
          </div>
          
          <div className="space-y-3">
            {mockCreditData.inquiries.map((inquiry, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{inquiry.type}</span>
                <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                  Hard Pull
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileTab;

