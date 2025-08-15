import React from 'react';
import { Lightbulb, TrendingUp, TrendingDown, AlertTriangle, CheckCircle, DollarSign, Star, FileText, BarChart3, Clock, Target, Users } from 'lucide-react';

const InsightTab = ({ restaurant }) => {
  const getRiskScore = () => {
    const creditScore = restaurant.owner.creditScore;
    const loanProgress = (restaurant.loan.amountPaid / restaurant.loan.amount) * 100;
    const avgRating = (restaurant.marketData.googleRating + restaurant.marketData.yelpRating) / 2;
    
    let riskScore = 0;
    
    // Credit score impact (40%)
    if (creditScore >= 750) riskScore += 40;
    else if (creditScore >= 700) riskScore += 30;
    else if (creditScore >= 650) riskScore += 20;
    else riskScore += 10;
    
    // Loan progress impact (30%)
    if (loanProgress >= 50) riskScore += 30;
    else if (loanProgress >= 25) riskScore += 20;
    else riskScore += 10;
    
    // Market performance impact (30%)
    if (avgRating >= 4.5) riskScore += 30;
    else if (avgRating >= 4.0) riskScore += 25;
    else if (avgRating >= 3.5) riskScore += 20;
    else riskScore += 15;
    
    return Math.round(riskScore);
  };

  const getRiskLevel = (score) => {
    if (score >= 80) return { level: 'Low Risk', color: 'text-green-600 bg-green-100', icon: CheckCircle };
    if (score >= 60) return { level: 'Moderate Risk', color: 'text-yellow-600 bg-yellow-100', icon: AlertTriangle };
    return { level: 'High Risk', color: 'text-red-600 bg-red-100', icon: AlertTriangle };
  };

  const getLoanHealth = () => {
    const progress = (restaurant.loan.amountPaid / restaurant.loan.amount) * 100;
    const monthsRemaining = Math.ceil((restaurant.loan.amountRemaining / (restaurant.loan.amountPaid / 12)));
    
    if (progress >= 50) return 'Excellent';
    if (progress >= 25) return 'Good';
    if (progress >= 10) return 'Fair';
    return 'Concerning';
  };

  const getMarketPosition = () => {
    const avgRating = (restaurant.marketData.googleRating + restaurant.marketData.yelpRating) / 2;
    const totalReviews = restaurant.marketData.googleReviews + restaurant.marketData.yelpReviews;
    
    if (avgRating >= 4.5 && totalReviews >= 200) return 'Market Leader';
    if (avgRating >= 4.0 && totalReviews >= 100) return 'Strong Performer';
    if (avgRating >= 3.5) return 'Competitive';
    return 'Needs Improvement';
  };

  const riskScore = getRiskScore();
  const riskLevel = getRiskLevel(riskScore);
  const RiskIcon = riskLevel.icon;

  return (
    <div className="space-y-6">
      {/* Risk Assessment */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <Target className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Risk Assessment</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">{riskScore}/100</div>
            <div className={`px-3 py-1 text-sm font-medium rounded-full ${riskLevel.color} inline-flex items-center space-x-1`}>
              <RiskIcon className="h-4 w-4" />
              <span>{riskLevel.level}</span>
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 mb-2">{getLoanHealth()}</div>
            <div className="text-sm text-gray-600">Loan Health</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 mb-2">{getMarketPosition()}</div>
            <div className="text-sm text-gray-600">Market Position</div>
          </div>
        </div>
      </div>

      {/* 360° Insight */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <Lightbulb className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">360° Insight</h3>
        </div>
        
        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
          <p className="text-gray-800 leading-relaxed">
            {restaurant.name} demonstrates {riskScore >= 80 ? 'exceptional' : riskScore >= 60 ? 'solid' : 'concerning'} business health with a {restaurant.owner.creditScore >= 750 ? 'strong' : restaurant.owner.creditScore >= 700 ? 'good' : 'fair'} credit profile and {((restaurant.loan.amountPaid / restaurant.loan.amount) * 100).toFixed(1)}% loan repayment progress. The restaurant maintains a competitive market position with a {((restaurant.marketData.googleRating + restaurant.marketData.yelpRating) / 2).toFixed(1)}/5.0 average rating across {(restaurant.marketData.googleReviews + restaurant.marketData.yelpReviews).toLocaleString()} customer reviews, indicating {((restaurant.marketData.googleRating + restaurant.marketData.yelpRating) / 2) >= 4.5 ? 'strong customer satisfaction and business fundamentals' : 'opportunities for customer experience improvement'}.
          </p>
        </div>
      </div>

      {/* Key Insights */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <Lightbulb className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Key Insights</h3>
        </div>
        
        <div className="space-y-4">
          {/* Credit Score Insight */}
          <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Users className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-blue-900">Credit Profile</h4>
              <p className="text-sm text-blue-700 mt-1">
                {restaurant.owner.name} has a {restaurant.owner.creditScore >= 750 ? 'strong' : 
                 restaurant.owner.creditScore >= 700 ? 'good' : 'fair'} credit score of {restaurant.owner.creditScore}. 
                {restaurant.owner.creditScore >= 750 ? ' This indicates excellent creditworthiness and low default risk.' :
                 restaurant.owner.creditScore >= 700 ? ' This suggests good financial management but may benefit from credit improvement strategies.' :
                 ' Consider implementing credit monitoring and improvement programs.'}
              </p>
            </div>
          </div>

          {/* Loan Performance Insight */}
          <div className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <DollarSign className="h-4 w-4 text-green-600" />
            </div>
            <div>
              <h4 className="font-medium text-green-900">Loan Performance</h4>
              <p className="text-sm text-green-700 mt-1">
                The loan is {((restaurant.loan.amountPaid / restaurant.loan.amount) * 100).toFixed(1)}% repaid with 
                ${restaurant.loan.amountRemaining.toLocaleString()} remaining. 
                {((restaurant.loan.amountPaid / restaurant.loan.amount) * 100) >= 50 ? 
                  ' This demonstrates strong repayment capability and financial discipline.' :
                  ' Monitor payment patterns closely and consider early intervention if needed.'}
              </p>
            </div>
          </div>

          {/* Market Performance Insight */}
          <div className="flex items-start space-x-3 p-4 bg-purple-50 rounded-lg">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Star className="h-4 w-4 text-purple-600" />
            </div>
            <div>
              <h4 className="font-medium text-purple-900">Market Performance</h4>
              <p className="text-sm text-purple-700 mt-1">
                {restaurant.name} maintains a {((restaurant.marketData.googleRating + restaurant.marketData.yelpRating) / 2).toFixed(1)}/5.0 
                average rating across {restaurant.marketData.googleReviews + restaurant.marketData.yelpReviews} reviews. 
                {((restaurant.marketData.googleRating + restaurant.marketData.yelpRating) / 2) >= 4.5 ? 
                  ' This exceptional customer satisfaction indicates strong business fundamentals and growth potential.' :
                  ' Focus on customer experience improvements to enhance market competitiveness.'}
              </p>
            </div>
          </div>

          {/* Document Compliance Insight */}
          <div className="flex items-start space-x-3 p-4 bg-yellow-50 rounded-lg">
            <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
              <FileText className="h-4 w-4 text-yellow-600" />
            </div>
            <div>
              <h4 className="font-medium text-yellow-900">Document Compliance</h4>
              <p className="text-sm text-yellow-700 mt-1">
                {restaurant.name} has {restaurant.documents.bankStatements.files.length} bank statements and 
                {restaurant.documents.taxReturns.files.length} tax returns on file. 
                {restaurant.documents.bankStatements.files.length >= 2 && restaurant.documents.taxReturns.files.length >= 2 ? 
                  ' Document compliance is excellent, providing good visibility into financial performance.' :
                  ' Consider requesting additional documentation to improve risk assessment.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <TrendingUp className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Recommendations</h3>
        </div>
        
        <div className="space-y-4">
          {riskScore >= 80 ? (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-medium text-green-900 mb-2">✅ Low Risk Profile - Continue Monitoring</h4>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• Maintain current monitoring frequency</li>
                <li>• Continue supporting business growth initiatives</li>
                <li>• Consider offering additional financial products</li>
              </ul>
            </div>
          ) : riskScore >= 60 ? (
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="font-medium text-yellow-900 mb-2">⚠️ Moderate Risk - Enhanced Monitoring</h4>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Increase monitoring frequency to monthly</li>
                <li>• Request additional financial documentation</li>
                <li>• Schedule quarterly business reviews</li>
              </ul>
            </div>
          ) : (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <h4 className="font-medium text-red-900 mb-2">🚨 High Risk - Immediate Action Required</h4>
              <ul className="text-sm text-red-700 space-y-1">
                <li>• Implement weekly monitoring</li>
                <li>• Require immediate financial updates</li>
                <li>• Consider loan restructuring options</li>
                <li>• Schedule emergency business review</li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Performance Trends */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <BarChart3 className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Performance Trends</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h4 className="font-medium text-gray-900">Loan Repayment Trend</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Original Amount</span>
                <span className="font-medium">${restaurant.loan.amount.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Amount Paid</span>
                <span className="font-medium text-green-600">${restaurant.loan.amountPaid.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Remaining</span>
                <span className="font-medium text-red-600">${restaurant.loan.amountRemaining.toLocaleString()}</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <h4 className="font-medium text-gray-900">Market Position Trend</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Google Rating</span>
                <span className="font-medium">{restaurant.marketData.googleRating}/5.0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Yelp Rating</span>
                <span className="font-medium">{restaurant.marketData.yelpRating}/5.0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Reviews</span>
                <span className="font-medium">{(restaurant.marketData.googleReviews + restaurant.marketData.yelpReviews).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Next Review Date */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <Clock className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Next Review Schedule</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-lg font-medium text-blue-900">Bank Statement</div>
            <div className="text-sm text-blue-700 mt-1">
              Due: {new Date(restaurant.documents.bankStatements.nextExpected).toLocaleDateString()}
            </div>
          </div>
          
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-lg font-medium text-green-900">Tax Return</div>
            <div className="text-sm text-green-700 mt-1">
              Due: {new Date(restaurant.documents.taxReturns.nextExpected).toLocaleDateString()}
            </div>
          </div>
          
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-lg font-medium text-purple-900">Risk Review</div>
            <div className="text-sm text-purple-700 mt-1">
              {riskScore >= 80 ? 'Quarterly' : riskScore >= 60 ? 'Monthly' : 'Weekly'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightTab;

