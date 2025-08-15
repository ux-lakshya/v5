import React, { useState } from 'react';
import { Star, MapPin, TrendingUp, Users, BarChart3, ExternalLink, Building2, MessageCircle, Calendar, User, Navigation } from 'lucide-react';

const MarketDataTab = ({ restaurant }) => {
  const [hoveredMarker, setHoveredMarker] = useState(null);
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />);
    }
    
    if (hasHalfStar) {
      stars.push(<Star key="half" className="h-5 w-5 text-yellow-400 fill-current" style={{ clipPath: 'inset(0 50% 0 0)' }} />);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="h-5 w-5 text-gray-300" />);
    }
    
    return stars;
  };

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return 'text-green-600';
    if (rating >= 4.0) return 'text-blue-600';
    if (rating >= 3.5) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRatingLabel = (rating) => {
    if (rating >= 4.5) return 'Excellent';
    if (rating >= 4.0) return 'Very Good';
    if (rating >= 3.5) return 'Good';
    if (rating >= 3.0) return 'Fair';
    return 'Poor';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Enhanced map rendering functions
  const getMapCoordinates = (lat, lng) => {
    // Convert lat/lng to SVG coordinates (simplified mapping)
    const baseLat = 34.05;
    const baseLng = -118.24;
    const scale = 1000;
    
    const x = ((lng - baseLng) * scale) + 50;
    const y = ((baseLat - lat) * scale) + 50;
    
    return { x: Math.max(20, Math.min(480, x)), y: Math.max(20, Math.min(280, y)) };
  };

  const renderMap = () => {
    const mainCoords = getMapCoordinates(restaurant.business.coordinates.lat, restaurant.business.coordinates.lng);
    
    return (
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <Navigation className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Location & Competitors Map</h3>
        </div>
        
        <div className="relative">
          {/* Enhanced Map Container */}
          <div className="w-full h-80 bg-gradient-to-br from-slate-50 via-blue-50 to-green-50 rounded-lg border-2 border-gray-300 relative overflow-hidden shadow-lg">
            {/* Map Background Grid */}
            <svg className="w-full h-full" viewBox="0 0 500 300">
              {/* Background gradient and patterns */}
              <defs>
                <linearGradient id="mapBg" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f8fafc" stopOpacity="1" />
                  <stop offset="50%" stopColor="#e0f2fe" stopOpacity="1" />
                  <stop offset="100%" stopColor="#dcfce7" stopOpacity="1" />
                </linearGradient>
                
                {/* Building patterns */}
                <pattern id="buildingPattern" width="20" height="20" patternUnits="userSpaceOnUse">
                  <rect width="20" height="20" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.5"/>
                </pattern>
                
                {/* Park pattern */}
                <pattern id="parkPattern" width="15" height="15" patternUnits="userSpaceOnUse">
                  <circle cx="7.5" cy="7.5" r="2" fill="#22c55e" opacity="0.3"/>
                  <circle cx="7.5" cy="7.5" r="1" fill="#16a34a" opacity="0.5"/>
                </pattern>
                
                {/* Water pattern */}
                <pattern id="waterPattern" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M0 10 Q5 5 10 10 T20 10" stroke="#0ea5e9" strokeWidth="1" fill="none" opacity="0.4"/>
                  <path d="M0 15 Q5 10 10 15 T20 15" stroke="#0ea5e9" strokeWidth="1" fill="none" opacity="0.3"/>
                </pattern>
              </defs>
              
              {/* Background */}
              <rect width="100%" height="100%" fill="url(#mapBg)" />
              
              {/* Water features */}
              <rect x="0" y="0" width="500" height="300" fill="url(#waterPattern)" opacity="0.1"/>
              
              {/* City blocks with buildings */}
              <g>
                {/* Downtown core */}
                <rect x="100" y="50" width="300" height="200" fill="url(#buildingPattern)" stroke="#94a3b8" strokeWidth="1"/>
                
                {/* Main streets - thicker and more prominent */}
                <g stroke="#64748b" strokeWidth="3" opacity="0.8">
                  <line x1="0" y1="150" x2="500" y2="150" />
                  <line x1="250" y1="0" x2="250" y2="300" />
                </g>
                
                {/* Secondary streets */}
                <g stroke="#94a3b8" strokeWidth="2" opacity="0.6">
                  <line x1="0" y1="75" x2="500" y2="75" />
                  <line x1="0" y1="225" x2="500" y2="225" />
                  <line x1="125" y1="0" x2="125" y2="300" />
                  <line x1="375" y1="0" x2="375" y2="300" />
                </g>
                
                {/* Street names */}
                <g className="text-xs font-medium fill-gray-700">
                  <text x="10" y="70" transform="rotate(-90, 10, 70)">Main Street</text>
                  <text x="10" y="145" transform="rotate(-90, 10, 145)">Downtown Blvd</text>
                  <text x="10" y="220" transform="rotate(-90, 10, 220)">Riverside Ave</text>
                  
                  <text x="120" y="20">Cherry Blossom Lane</text>
                  <text x="245" y="20">Olive Street</text>
                  <text x="370" y="20">Curry Road</text>
                </g>
                
                {/* Parks and green spaces */}
                <g>
                  {/* Central Park */}
                  <rect x="200" y="100" width="100" height="60" fill="url(#parkPattern)" stroke="#22c55e" strokeWidth="2" rx="5"/>
                  <text x="250" y="135" textAnchor="middle" className="text-xs font-medium fill-green-800">Central Park</text>
                  
                  {/* Small park near French Quarter */}
                  <rect x="50" y="80" width="40" height="30" fill="url(#parkPattern)" stroke="#22c55e" strokeWidth="1" rx="3"/>
                  <text x="70" y="97" textAnchor="middle" className="text-xs font-medium fill-green-800">Plaza</text>
                </g>
                
                {/* Building outlines for major landmarks */}
                <g>
                  {/* City Hall */}
                  <rect x="220" y="60" width="60" height="30" fill="#f8fafc" stroke="#475569" strokeWidth="2" rx="3"/>
                  <text x="250" y="78" textAnchor="middle" className="text-xs font-bold fill-gray-700">City Hall</text>
                  
                  {/* Shopping Center */}
                  <rect x="320" y="70" width="70" height="40" fill="#f8fafc" stroke="#475569" strokeWidth="2" rx="3"/>
                  <text x="355" y="92" textAnchor="middle" className="text-xs font-bold fill-gray-700">Mall</text>
                </g>
              </g>
              
              {/* Main Restaurant Marker - Enhanced */}
              <g>
                {/* Restaurant building outline */}
                <rect 
                  x={mainCoords.x - 15} 
                  y={mainCoords.y - 10} 
                  width="30" 
                  height="20" 
                  fill="#3b82f6" 
                  stroke="#1d4ed8" 
                  strokeWidth="2" 
                  rx="3"
                  className="cursor-pointer hover:fill-blue-500 transition-colors"
                  onMouseEnter={() => setHoveredMarker({ type: 'main', data: restaurant })}
                  onMouseLeave={() => setHoveredMarker(null)}
                />
                {/* Restaurant icon */}
                <text 
                  x={mainCoords.x} 
                  y={mainCoords.y + 5} 
                  textAnchor="middle" 
                  className="text-sm font-bold fill-white"
                >
                  🍽️
                </text>
                {/* Restaurant name label */}
                <text 
                  x={mainCoords.x} 
                  y={mainCoords.y + 25} 
                  textAnchor="middle" 
                  className="text-xs font-medium fill-blue-700"
                >
                  {restaurant.name.split(' ')[0]}
                </text>
              </g>
              
              {/* Competitor Markers - Enhanced */}
              {restaurant.marketData.competitors.map((competitor, index) => {
                const coords = getMapCoordinates(competitor.coordinates.lat, competitor.coordinates.lng);
                return (
                  <g key={index}>
                    {/* Competitor building outline */}
                    <rect 
                      x={coords.x - 12} 
                      y={coords.y - 8} 
                      width="24" 
                      height="16" 
                      fill="#ef4444" 
                      stroke="#dc2626" 
                      strokeWidth="2" 
                      rx="2"
                      className="cursor-pointer hover:fill-red-500 transition-colors"
                      onMouseEnter={() => setHoveredMarker({ type: 'competitor', data: competitor })}
                      onMouseLeave={() => setHoveredMarker(null)}
                    />
                    {/* Competitor icon */}
                    <text 
                      x={coords.x} 
                      y={coords.y + 2} 
                      textAnchor="middle" 
                      className="text-xs font-bold fill-white"
                    >
                      🏪
                    </text>
                    {/* Competitor number */}
                    <text 
                      x={coords.x} 
                      y={coords.y + 20} 
                      textAnchor="middle" 
                      className="text-xs font-medium fill-red-700"
                    >
                      #{index + 1}
                    </text>
                  </g>
                );
              })}
              
              {/* Enhanced Legend */}
              <g>
                {/* Legend background */}
                <rect x="400" y="20" width="90" height="80" fill="rgba(255,255,255,0.9)" stroke="#d1d5db" strokeWidth="1" rx="5"/>
                
                {/* Main Restaurant Legend */}
                <rect x="410" y="30" width="20" height="15" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1" rx="2"/>
                <text x="435" y="40" className="text-xs fill-gray-700">Main Restaurant</text>
                
                {/* Competitors Legend */}
                <rect x="410" y="50" width="20" height="15" fill="#ef4444" stroke="#dc2626" strokeWidth="1" rx="2"/>
                <text x="435" y="60" className="text-xs fill-gray-700">Competitors</text>
                
                {/* Parks Legend */}
                <rect x="410" y="70" width="20" height="15" fill="url(#parkPattern)" stroke="#22c55e" strokeWidth="1" rx="2"/>
                <text x="435" y="70" className="text-xs fill-gray-700">Parks</text>
              </g>
              
              {/* Scale indicator */}
              <g>
                <line x1="20" y1="270" x2="120" y2="270" stroke="#64748b" strokeWidth="2"/>
                <line x1="20" y1="265" x2="20" y2="275" stroke="#64748b" strokeWidth="2"/>
                <line x1="120" y1="265" x2="120" y2="275" stroke="#64748b" strokeWidth="2"/>
                <text x="70" y="285" textAnchor="middle" className="text-xs fill-gray-600">0.1 miles</text>
              </g>
            </svg>
            
            {/* Enhanced Tooltip */}
            {hoveredMarker && (
              <div 
                className="absolute bg-white border border-gray-200 rounded-lg shadow-xl p-4 z-10 max-w-xs backdrop-blur-sm bg-white/95"
                style={{
                  left: hoveredMarker.type === 'main' ? mainCoords.x + 25 : getMapCoordinates(hoveredMarker.data.coordinates.lat, hoveredMarker.data.coordinates.lng).x + 25,
                  top: hoveredMarker.type === 'main' ? mainCoords.y - 50 : getMapCoordinates(hoveredMarker.data.coordinates.lat, hoveredMarker.data.coordinates.lng).y - 50
                }}
              >
                <div className="font-semibold text-gray-900 text-sm mb-2">
                  {hoveredMarker.type === 'main' ? '🍽️ ' + hoveredMarker.data.name : '🏪 ' + hoveredMarker.data.name}
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  {hoveredMarker.type === 'main' ? hoveredMarker.data.business.address : hoveredMarker.data.address}
                </div>
                {hoveredMarker.type === 'competitor' && (
                  <>
                    <div className="text-sm text-gray-600 mb-2">
                      Rating: {hoveredMarker.data.rating}/5.0 • {hoveredMarker.data.distance}
                    </div>
                    <div className="text-xs text-gray-500">
                      Click for more details
                    </div>
                  </>
                )}
                {hoveredMarker.type === 'main' && (
                  <div className="text-xs text-gray-500">
                    Your restaurant location
                  </div>
                )}
              </div>
            )}
          </div>
          
          {/* Enhanced Map Info */}
          <div className="mt-3 text-sm text-gray-600 text-center">
            <p className="font-medium">Interactive Downtown Map - {restaurant.name} & {restaurant.marketData.competitors.length} Competitors</p>
            <p className="text-xs mt-1 text-gray-500">📍 Hover over markers • 🏞️ Green areas are parks • 🏢 Buildings show city layout</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Map Section */}
      {renderMap()}
      
      {/* Business Reviews Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Google Reviews */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">G</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Google Reviews</h3>
          </div>
          
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center space-x-1">
              {renderStars(restaurant.marketData.googleRating)}
            </div>
            <div className="text-3xl font-bold text-gray-900">{restaurant.marketData.googleRating}</div>
            <div className={`text-sm font-medium ${getRatingColor(restaurant.marketData.googleRating)}`}>
              {getRatingLabel(restaurant.marketData.googleRating)}
            </div>
            <div className="text-sm text-gray-600">
              Based on {restaurant.marketData.googleReviews.toLocaleString()} reviews
            </div>
          </div>
          
          {/* Google Search Metrics */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Search Performance</h4>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="text-center p-2 bg-blue-50 rounded">
                <div className="text-lg font-bold text-blue-600">2.4K</div>
                <div className="text-xs text-blue-600">Monthly Searches</div>
              </div>
              <div className="text-center p-2 bg-green-50 rounded">
                <div className="text-lg font-bold text-green-600">78%</div>
                <div className="text-xs text-green-600">Search Visibility</div>
              </div>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-600">Top Keywords:</span>
                <span className="text-gray-900">"restaurant near me", "best food"</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Local Pack:</span>
                <span className="text-gray-900">Position #2</span>
              </div>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-200">
            <button className="w-full btn-primary flex items-center justify-center space-x-2">
              <ExternalLink className="h-4 w-4" />
              <span>View on Google</span>
            </button>
          </div>
        </div>

        {/* Yelp Reviews */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">Y</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Yelp Reviews</h3>
          </div>
          
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center space-x-1">
              {renderStars(restaurant.marketData.yelpRating)}
            </div>
            <div className="text-3xl font-bold text-gray-900">{restaurant.marketData.yelpRating}</div>
            <div className={`text-sm font-medium ${getRatingColor(restaurant.marketData.yelpRating)}`}>
              {getRatingLabel(restaurant.marketData.yelpRating)}
            </div>
            <div className="text-sm text-gray-600">
              Based on {restaurant.marketData.yelpReviews.toLocaleString()} reviews
            </div>
          </div>
          
          {/* Yelp Search Metrics */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Search Performance</h4>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="text-center p-2 bg-red-50 rounded">
                <div className="text-lg font-bold text-red-600">1.8K</div>
                <div className="text-xs text-red-600">Monthly Searches</div>
              </div>
              <div className="text-center p-2 bg-green-50 rounded">
                <div className="text-lg font-bold text-green-600">65%</div>
                <div className="text-xs text-green-600">Search Visibility</div>
              </div>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-600">Top Keywords:</span>
                <span className="text-gray-900">"restaurant reviews", "dining"</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Search Ranking:</span>
                <span className="text-gray-900">Top 5 Results</span>
              </div>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-200">
            <button className="w-full btn-primary flex items-center justify-center space-x-2">
              <ExternalLink className="h-4 w-4" />
              <span>View on Yelp</span>
            </button>
          </div>
        </div>
      </div>

      {/* Individual Reviews Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Google Reviews List */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <MessageCircle className="h-6 w-6 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Google Reviews</h3>
            <span className="text-sm text-gray-500">({restaurant.marketData.googleReviewsList?.length || 0} reviews)</span>
          </div>
          
          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {restaurant.marketData.googleReviewsList ? (
              restaurant.marketData.googleReviewsList.map((review) => (
                <div key={review.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors duration-200">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <span className="font-medium text-gray-900">{review.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {renderStars(review.rating)}
                    </div>
                  </div>
                  
                  <p className="text-gray-700 text-sm mb-3 leading-relaxed">{review.text}</p>
                  
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <Calendar className="h-3 w-3" />
                    <span>{formatDate(review.date)}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <MessageCircle className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                <p>No reviews available</p>
              </div>
            )}
          </div>
        </div>

        {/* Yelp Reviews List */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <MessageCircle className="h-6 w-6 text-red-600" />
            <h3 className="text-lg font-semibold text-gray-900">Yelp Reviews</h3>
            <span className="text-sm text-gray-500">({restaurant.marketData.yelpReviewsList?.length || 0} reviews)</span>
          </div>
          
          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {restaurant.marketData.yelpReviewsList ? (
              restaurant.marketData.yelpReviewsList.map((review) => (
                <div key={review.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors duration-200">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <span className="font-medium text-gray-900">{review.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {renderStars(review.rating)}
                    </div>
                  </div>
                  
                  <p className="text-gray-700 text-sm mb-3 leading-relaxed">{review.text}</p>
                  
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <Calendar className="h-3 w-3" />
                    <span>{formatDate(review.date)}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <MessageCircle className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                <p>No reviews available</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Rating Comparison Chart */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <BarChart3 className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Rating Comparison</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Google</span>
            <div className="flex items-center space-x-2">
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: `${(restaurant.marketData.googleRating / 5) * 100}%` }}
                ></div>
              </div>
              <span className="text-sm font-medium text-gray-900 w-8 text-right">
                {restaurant.marketData.googleRating}
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Yelp</span>
            <div className="flex items-center space-x-2">
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-red-500 h-2 rounded-full"
                  style={{ width: `${(restaurant.marketData.yelpRating / 5) * 100}%` }}
                ></div>
              </div>
              <span className="text-sm font-medium text-gray-900 w-8 text-right">
                {restaurant.marketData.yelpRating}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Competitor Analysis */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <TrendingUp className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Competitor Analysis</h3>
        </div>
        
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Reviews and ratings from competing restaurants in the area
          </p>
          
          <div className="space-y-3">
            {restaurant.marketData.competitors.map((competitor, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Building2 className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{competitor.name}</h4>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-3 w-3 text-gray-400" />
                        <span className="text-sm text-gray-600">{competitor.distance}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center space-x-1 mb-1">
                      {renderStars(competitor.rating)}
                    </div>
                    <div className="text-sm font-medium text-gray-900">{competitor.rating}</div>
                    <div className="text-xs text-gray-500">
                      {getRatingLabel(competitor.rating)}
                    </div>
                  </div>
                </div>
                
                {/* Competitor Performance Blurb */}
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="text-sm text-gray-700 leading-relaxed">
                    {competitor.rating > restaurant.marketData.googleRating ? (
                      <span className="text-orange-600 font-medium">⚠️ Higher rated</span>
                    ) : competitor.rating < restaurant.marketData.googleRating ? (
                      <span className="text-green-600 font-medium">✅ Lower rated</span>
                    ) : (
                      <span className="text-blue-600 font-medium">🔄 Similar rating</span>
                    )}{' '}
                    than {restaurant.name}. 
                    {competitor.rating >= 4.5 ? (
                      <span className="text-green-600"> This competitor excels in customer satisfaction</span>
                    ) : competitor.rating >= 4.0 ? (
                      <span className="text-blue-600"> This competitor maintains good quality standards</span>
                    ) : (
                      <span className="text-gray-600"> This competitor has room for improvement</span>
                    )}{' '}
                    with {competitor.reviews || 'moderate'} reviews. 
                    {competitor.distance.includes('0.2') || competitor.distance.includes('0.3') ? (
                      <span className="text-purple-600 font-medium"> Located very close, direct competition for foot traffic.</span>
                    ) : competitor.distance.includes('0.5') || competitor.distance.includes('0.7') ? (
                      <span className="text-blue-600 font-medium"> Moderate distance, competes for area customers.</span>
                    ) : (
                      <span className="text-gray-600 font-medium"> Further away, less direct competition.</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Market Insights */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <Users className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Market Insights</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {restaurant.marketData.googleReviews + restaurant.marketData.yelpReviews}
            </div>
            <div className="text-sm text-blue-700">Total Reviews</div>
          </div>
          
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {((restaurant.marketData.googleRating + restaurant.marketData.yelpRating) / 2).toFixed(1)}
            </div>
            <div className="text-sm text-green-700">Average Rating</div>
          </div>
          
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">
              {restaurant.marketData.competitors.length}
            </div>
            <div className="text-sm text-purple-700">Nearby Competitors</div>
          </div>
        </div>
        
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Performance Summary</h4>
          <p className="text-sm text-gray-600">
            {restaurant.name} maintains a strong market position with an average rating of{' '}
            {((restaurant.marketData.googleRating + restaurant.marketData.yelpRating) / 2).toFixed(1)}/5.0, 
            which is {restaurant.marketData.googleRating > 4.5 ? 'excellent' : 'good'} compared to competitors. 
            The business has received {restaurant.marketData.googleReviews + restaurant.marketData.yelpReviews} total reviews 
            across major platforms, indicating strong customer engagement.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MarketDataTab;

