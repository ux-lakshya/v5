import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Users, Star, CreditCard, BarChart3, PieChart, LineChart } from 'lucide-react';

const FinancesTab = ({ restaurant }) => {
  // Dummy financial data - in real app this would come from BILL API and POS
  const financialData = {
    businessOverview: {
      businessName: restaurant.name,
      ownerName: restaurant.owner.name,
      starRating: restaurant.marketData.googleRating,
      reviewCount: restaurant.marketData.googleReviews,
      totalEmployees: restaurant.business.employees,
      creditScore: restaurant.owner.creditScore,
      loanAmount: restaurant.loan.amount,
      loanAmountPaid: restaurant.loan.amountPaid
    },
    cashPosition: {
      cashOnHand: 88000,
      dpo: 12,
      dso: 6,
      inventoryDays: 7
    },
    employeeData: {
      totalEmployees: restaurant.business.employees,
      hiredLastQuarter: 4,
      letGoLastQuarter: 2,
      monthlySalaryExpenses: 21500
    },
    revenueDistribution: {
      dineIn: { amount: 125000, percentage: 52 },
      takeOut: { amount: 53000, percentage: 22 },
      wholesale: { amount: 41000, percentage: 17 },
      catering: { amount: 22000, percentage: 9 },
      totalPOS: 178000,
      totalInvoice: 63000,
      posInvoiceRatio: 2.83
    },
    cogsDistribution: {
      ingredients: { amount: 98000, percentage: 30 },
      personnel: { amount: 130000, percentage: 40 },
      rentMaintenance: { amount: 49000, percentage: 15 },
      transportationDelivery: { amount: 20000, percentage: 6 },
      storageWarehousing: { amount: 10000, percentage: 3 },
      utilitiesInsurance: { amount: 13000, percentage: 4 }
    },
    cashFlowProjections: [
      { week: 1, date: '8/15', inflows: 45000 },
      { week: 2, date: '8/22', inflows: 48000 },
      { week: 3, date: '8/29', inflows: 49000 },
      { week: 4, date: '9/5', inflows: 52000 },
      { week: 5, date: '9/12', inflows: 50000 },
      { week: 6, date: '9/19', inflows: 47000 },
      { week: 7, date: '9/26', inflows: 49000 },
      { week: 8, date: '10/3', inflows: 51000 },
      { week: 9, date: '10/10', inflows: 45000 },
      { week: 10, date: '10/17', inflows: 50000 },
      { week: 11, date: '10/24', inflows: 52000 },
      { week: 12, date: '10/31', inflows: 50000 },
      { week: 13, date: '11/7', inflows: 52000 }
    ],
    monthlyComparison: [
      { month: 'Feb\'25', revenue: 58000, cogs: 28000, grossMargin: 50 },
      { month: 'Mar\'25', revenue: 50000, cogs: 25000, grossMargin: 51 },
      { month: 'Apr\'25', revenue: 57000, cogs: 20000, grossMargin: 53 },
      { month: 'May\'25', revenue: 48000, cogs: 22000, grossMargin: 52 },
      { month: 'Jun\'25', revenue: 54000, cogs: 18000, grossMargin: 54 },
      { month: 'Jul\'25', revenue: 48000, cogs: 16000, grossMargin: 53 }
    ]
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (value) => {
    return `${value}%`;
  };

  // Simple pie chart component
  const PieChartComponent = ({ data, title, colors }) => {
    const total = Object.values(data).reduce((sum, item) => sum + item.percentage, 0);
    let currentAngle = 0;

    return (
      <div className="relative w-48 h-48 mx-auto">
        <svg width="192" height="192" viewBox="0 0 192 192" className="transform -rotate-90">
          {Object.entries(data).map(([key, item], index) => {
            const percentage = item.percentage;
            const angle = (percentage / total) * 360;
            const startAngle = currentAngle;
            currentAngle += angle;
            
            const x1 = 96 + 80 * Math.cos((startAngle * Math.PI) / 180);
            const y1 = 96 + 80 * Math.sin((startAngle * Math.PI) / 180);
            const x2 = 96 + 80 * Math.cos((currentAngle * Math.PI) / 180);
            const y2 = 96 + 80 * Math.sin((currentAngle * Math.PI) / 180);
            
            const largeArcFlag = angle > 180 ? 1 : 0;
            
            return (
              <path
                key={key}
                d={`M 96 96 L ${x1} ${y1} A 80 80 0 ${largeArcFlag} 1 ${x2} ${y2} Z`}
                fill={colors[index % colors.length]}
                stroke="white"
                strokeWidth="2"
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-lg font-bold text-gray-700">{title}</div>
            <div className="text-sm text-gray-500">Total</div>
          </div>
        </div>
      </div>
    );
  };

  // Simple line chart component
  const LineChartComponent = ({ data, title, yAxisLabel }) => {
    const maxValue = Math.max(...data.map(item => item.inflows));
    const minValue = Math.min(...data.map(item => item.inflows));
    const range = maxValue - minValue;
    
    // Create Y-axis labels from $10k to $60k in $10k increments
    const yAxisLabels = [60000, 50000, 40000, 30000, 20000, 10000];
    
    return (
      <div className="w-full h-64">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">{title}</h4>
        <div className="relative h-48 border-l border-b border-gray-300">
          {/* Grid lines */}
          {yAxisLabels.map((label, index) => (
            <div
              key={index}
              className="absolute w-full border-t border-gray-200"
              style={{ top: `${(index / (yAxisLabels.length - 1)) * 100}%` }}
            />
          ))}
          
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500">
            {yAxisLabels.map((label, index) => (
              <span key={index} className="transform -translate-x-1">
                {formatCurrency(label)}
              </span>
            ))}
          </div>
          
          {/* X-axis labels (dates) */}
          <div className="absolute bottom-0 left-0 w-full flex justify-between text-xs text-gray-500">
            {data.map((item, index) => (
              <span 
                key={index} 
                className="transform -rotate-45 origin-top-left"
                style={{ 
                  left: `${(index / (data.length - 1)) * 100}%`,
                  position: 'absolute',
                  transform: 'translateX(-50%) rotate(-45deg)'
                }}
              >
                {item.date}
              </span>
            ))}
          </div>
          
          {/* SVG container for lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {/* Draw connecting lines first */}
            {data.map((item, index) => {
              if (index === 0) return null; // Skip first point
              
              const prevItem = data[index - 1];
              const x1 = (index - 1) / (data.length - 1) * 100;
              const y1 = 100 - ((prevItem.inflows - 10000) / (60000 - 10000)) * 100;
              const x2 = index / (data.length - 1) * 100;
              const y2 = 100 - ((item.inflows - 10000) / (60000 - 10000)) * 100;
              
              return (
                <line
                  key={`line-${index}`}
                  x1={`${x1}%`}
                  y1={`${y1}%`}
                  x2={`${x2}%`}
                  y2={`${y2}%`}
                  stroke="#0d9488"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              );
            })}
          </svg>
          
          {/* Data points on top */}
          {data.map((item, index) => {
            const x = (index / (data.length - 1)) * 100;
            // Map the value to the chart height (invert Y so higher values are at top)
            const y = 100 - ((item.inflows - 10000) / (60000 - 10000)) * 100;
            
            return (
              <div key={index} className="absolute">
                {/* Data point */}
                <div 
                  className="w-2 h-2 bg-teal-600 rounded-full transform -translate-x-1 -translate-y-1"
                  style={{ left: `${x}%`, top: `${y}%` }}
                />
              </div>
            );
          })}
          
          {/* Legend */}
          <div className="absolute top-0 left-0 flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 bg-teal-600 rounded-full"></div>
            <span className="text-gray-700">Total Inflow</span>
          </div>
        </div>
      </div>
    );
  };

  // Simple bar chart component - FIXED to show bars properly
  const BarChartComponent = ({ data, title }) => {
    const maxValue = Math.max(...data.map(item => Math.max(item.revenue, item.cogs)));
    
    // Create Y-axis labels from $10k to $60k in $10k increments
    const yAxisLabels = [60000, 50000, 40000, 30000, 20000, 10000];
    
    return (
      <div className="w-full h-64">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">{title}</h4>
        <div className="relative h-48 border-l border-b border-gray-300">
          {/* Grid lines */}
          {yAxisLabels.map((label, index) => (
            <div
              key={index}
              className="absolute w-full border-t border-gray-200 border-dashed"
              style={{ top: `${(index / (yAxisLabels.length - 1)) * 100}%` }}
            />
          ))}
          
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500">
            {yAxisLabels.map((label, index) => (
              <span key={index} className="transform -translate-x-1">
                {formatCurrency(label)}
              </span>
            ))}
          </div>
          
          {/* Bars Container - FIXED positioning and sizing */}
          <div className="absolute inset-0 flex items-end justify-between px-8">
            {data.map((item, index) => {
              const revenueHeight = (item.revenue / 60000) * 100;
              const cogsHeight = (item.cogs / 60000) * 100;
              
              return (
                <div key={index} className="flex flex-col items-center space-y-1">
                  {/* Revenue bar - made wider and more visible */}
                  <div 
                    className="w-10 bg-blue-600 rounded-t"
                    style={{ height: `${revenueHeight}%` }}
                  />
                  {/* COGS bar - made wider and more visible */}
                  <div 
                    className="w-10 bg-blue-300 rounded-t"
                    style={{ height: `${cogsHeight}%` }}
                  />
                </div>
              );
            })}
          </div>
          
          {/* Month labels below x-axis */}
          <div className="absolute -bottom-6 left-0 w-full flex justify-between px-8">
            {data.map((item, index) => (
              <span key={index} className="text-xs text-gray-600 transform -rotate-45 origin-top-left">
                {item.month}
              </span>
            ))}
          </div>
          
          {/* Gross Margin Trendline */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {data.map((item, index) => {
              if (index === 0) return null; // Skip first point
              
              const prevItem = data[index - 1];
              const x1 = (index - 1) / (data.length - 1) * 80 + 10;
              const y1 = 100 - ((prevItem.grossMargin * 1000) / 60000) * 100;
              const x2 = index / (data.length - 1) * 80 + 10;
              const y2 = 100 - ((item.grossMargin * 1000) / 60000) * 100;
              
              return (
                <line
                  key={`trendline-${index}`}
                  x1={`${x1}%`}
                  y1={`${y1}%`}
                  x2={`${x2}%`}
                  y2={`${y2}%`}
                  stroke="#6b7280"
                  strokeWidth="2"
                  strokeDasharray="4"
                  strokeLinecap="round"
                />
              );
            })}
          </svg>
          
          {/* Gross Margin Data Points */}
          {data.map((item, index) => {
            const x = (index / (data.length - 1)) * 80 + 10;
            const y = 100 - ((item.grossMargin * 1000) / 60000) * 100;
            
            return (
              <div 
                key={`point-${index}`}
                className="absolute w-2 h-2 bg-gray-500 rounded-full transform -translate-x-1 -translate-y-1"
                style={{ left: `${x}%`, top: `${y}%` }}
              />
            );
          })}
          
          {/* Legend */}
          <div className="absolute top-0 right-0 flex items-center space-x-4 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-600 rounded"></div>
              <span>Revenue</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-300 rounded"></div>
              <span>COGS</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
              <span>Gross Margin</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <BarChart3 className="h-6 w-6 text-blue-600" />
            <div>
              <h3 className="text-lg font-semibold text-blue-900">Financial Dashboard</h3>
              <p className="text-sm text-blue-700">
                This dashboard presents key operational and financial metrics for {restaurant.name}, 
                consolidating data from POS and BILL APIs. All data shown is for demonstration purposes.
              </p>
            </div>
          </div>
          <div className="text-sm text-blue-600 font-medium">
            Data from: POS & BILL API
          </div>
        </div>
      </div>

      {/* Business Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Business Name</p>
              <p className="text-lg font-semibold text-gray-900">{financialData.businessOverview.businessName}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Owner</p>
              <p className="text-lg font-semibold text-gray-900">{financialData.businessOverview.ownerName}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Star className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Rating</p>
              <p className="text-lg font-semibold text-gray-900">
                {financialData.businessOverview.starRating} ({financialData.businessOverview.reviewCount} reviews)
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <CreditCard className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Credit Score</p>
              <p className="text-lg font-semibold text-gray-900">{financialData.businessOverview.creditScore}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Cash Position */}
          <div className="card">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Cash Position</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Cash on Hand:</span>
                <span className="font-semibold text-green-600">{formatCurrency(financialData.cashPosition.cashOnHand)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Days Payable Outstanding (DPO):</span>
                <span className="font-semibold">{financialData.cashPosition.dpo} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Days Sales Outstanding (DSO):</span>
                <span className="font-semibold">{financialData.cashPosition.dso} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Inventory Days (ID):</span>
                <span className="font-semibold">{financialData.cashPosition.inventoryDays} days</span>
              </div>
            </div>
          </div>

          {/* Employee Data */}
          <div className="card">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Employee Data</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{financialData.employeeData.totalEmployees}</div>
                <p className="text-sm text-gray-600">Total Employees</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{financialData.employeeData.hiredLastQuarter}</div>
                <p className="text-sm text-gray-600">Hired Last Quarter</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600">{financialData.employeeData.letGoLastQuarter}</div>
                <p className="text-sm text-gray-600">Let Go Last Quarter</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{formatCurrency(financialData.employeeData.monthlySalaryExpenses)}</div>
                <p className="text-sm text-gray-600">Total Amount paid in salaries every month</p>
              </div>
            </div>
          </div>

          {/* Revenue Distribution */}
          <div className="card">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Revenue Distribution (Apr'25 - Jun'25)</h4>
            <div className="flex flex-col lg:flex-row items-center gap-6">
              {/* Pie Chart */}
              <div className="flex-shrink-0">
                <PieChartComponent 
                  data={{
                    dineIn: { percentage: financialData.revenueDistribution.dineIn.percentage },
                    takeOut: { percentage: financialData.revenueDistribution.takeOut.percentage },
                    wholesale: { percentage: financialData.revenueDistribution.wholesale.percentage },
                    catering: { percentage: financialData.revenueDistribution.catering.percentage }
                  }}
                  title="Revenue"
                  colors={['#60a5fa', '#3b82f6', '#9ca3af', '#374151']}
                />
              </div>
              
              {/* Legend and Details */}
              <div className="flex-1 space-y-4">
                {/* Legend */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-300 rounded-full"></div>
                    <span className="text-sm text-gray-700">Dine-in (POS)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    <span className="text-sm text-gray-700">Take-out (POS)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                    <span className="text-sm text-gray-700">Wholesale (Invoice)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-800 rounded-full"></div>
                    <span className="text-sm text-gray-700">Catering (Invoice)</span>
                  </div>
                </div>
                
                {/* Summary Totals */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-blue-600">{formatPercentage(financialData.revenueDistribution.dineIn.percentage + financialData.revenueDistribution.takeOut.percentage)}</div>
                      <p className="text-sm text-gray-600">Total POS Revenue</p>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-green-600">{formatPercentage(financialData.revenueDistribution.wholesale.percentage + financialData.revenueDistribution.catering.percentage)}</div>
                      <p className="text-sm text-gray-600">Total Invoice Revenue</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* COGS Distribution */}
          <div className="card">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">COGS Distribution (Apr'25 - Jun'25)</h4>
            <div className="flex flex-col lg:flex-row items-center gap-6">
              {/* Pie Chart */}
              <div className="flex-shrink-0">
                <PieChartComponent 
                  data={{
                    ingredients: { percentage: financialData.cogsDistribution.ingredients.percentage },
                    personnel: { percentage: financialData.cogsDistribution.personnel.percentage },
                    rentMaintenance: { percentage: financialData.cogsDistribution.rentMaintenance.percentage },
                    transportationDelivery: { percentage: financialData.cogsDistribution.transportationDelivery.percentage },
                    storageWarehousing: { percentage: financialData.cogsDistribution.storageWarehousing.percentage },
                    utilitiesInsurance: { percentage: financialData.cogsDistribution.utilitiesInsurance.percentage }
                  }}
                  title="COGS"
                  colors={['#60a5fa', '#3b82f6', '#374151', '#9ca3af', '#1e40af', '#6b7280']}
                />
              </div>
              
              {/* Legend and Details */}
              <div className="flex-1 space-y-4">
                {/* Legend */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-300 rounded-full"></div>
                    <span className="text-sm text-gray-700">Ingredients</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    <span className="text-sm text-gray-700">Personnel (W2 & contract)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-800 rounded-full"></div>
                    <span className="text-sm text-gray-700">Rent & Maintenance</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                    <span className="text-sm text-gray-700">Transportation & Delivery</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-800 rounded-full"></div>
                    <span className="text-sm text-gray-700">Storage & Warehousing</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                    <span className="text-sm text-gray-700">Utilities & Insurance</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Loan Details */}
          <div className="card">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Loan Details</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Amount Sanctioned:</span>
                <span className="font-semibold text-green-600">{formatCurrency(financialData.businessOverview.loanAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Amount Paid:</span>
                <span className="font-semibold text-blue-600">{formatCurrency(financialData.businessOverview.loanAmountPaid)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Remaining:</span>
                <span className="font-semibold text-red-600">{formatCurrency(financialData.businessOverview.loanAmount - financialData.businessOverview.loanAmountPaid)}</span>
              </div>
            </div>
          </div>

          {/* Cash Flow Projections */}
          <div className="card">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Cash Flow Projections (13 Weeks)</h4>
            <LineChartComponent 
              data={financialData.cashFlowProjections}
              title="Total Inflow"
              yAxisLabel="Amount ($)"
            />
          </div>

          {/* COGS vs Revenue Comparison */}
          <div className="card">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">COGS vs Revenue (Trailing Six Months)</h4>
            <BarChartComponent 
              data={financialData.monthlyComparison}
              title="Monthly Comparison"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancesTab;
