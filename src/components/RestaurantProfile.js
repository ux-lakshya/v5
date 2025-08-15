import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { restaurants } from '../data/restaurants';
import { ArrowLeft, Building2, User, MapPin, DollarSign, Calendar, Star, Download, Upload, FileText, BarChart3, Lightbulb, TrendingUp } from 'lucide-react';
import ProfileTab from './tabs/ProfileTab';
import DocumentsTab from './tabs/DocumentsTab';
import MarketDataTab from './tabs/MarketDataTab';
import InsightTab from './tabs/InsightTab';
import FinancesTab from './tabs/FinancesTab';

const RestaurantProfile = () => {
  const { id } = useParams();
  const restaurant = restaurants.find(r => r.id === parseInt(id));
  const [activeTab, setActiveTab] = useState('profile');

  if (!restaurant) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Restaurant not found.</p>
        <Link to="/" className="btn-primary mt-4 inline-block">Back to Directory</Link>
      </div>
    );
  }

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'finances', name: 'Finances', icon: TrendingUp },
    { id: 'documents', name: 'Documents', icon: FileText },
    { id: 'market-data', name: 'Market Data', icon: BarChart3 },
    { id: 'insight', name: '360° Insight', icon: Lightbulb }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileTab restaurant={restaurant} />;
      case 'finances':
        return <FinancesTab restaurant={restaurant} />;
      case 'documents':
        return <DocumentsTab restaurant={restaurant} />;
      case 'market-data':
        return <MarketDataTab restaurant={restaurant} />;
      case 'insight':
        return <InsightTab restaurant={restaurant} />;
      default:
        return <ProfileTab restaurant={restaurant} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link
            to="/"
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Directory</span>
          </Link>
          <div className="h-6 w-px bg-gray-300"></div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{restaurant.name}</h1>
            <p className="text-gray-600">{restaurant.cuisine} Cuisine • {restaurant.business.address}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <p className="text-sm text-gray-600">Loan Amount</p>
            <p className="text-xl font-bold text-green-600">
              ${restaurant.loan.amount.toLocaleString()}
            </p>
          </div>
          <div className="h-12 w-px bg-gray-300"></div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Credit Score</p>
            <p className="text-xl font-bold text-blue-600">
              {restaurant.owner.creditScore}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'tab-active'
                    : 'tab-inactive'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="min-h-96">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default RestaurantProfile;

