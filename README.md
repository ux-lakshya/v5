# Restaurant Loan Monitor

A comprehensive web application for banking professionals to monitor loans given to small business restaurants. This tool provides a complete 360° view of restaurant loan portfolios with detailed insights, document management, and market analysis.

## Features

### 🏠 Directory View
- **Search & Filter**: Find restaurants by name, owner, or cuisine type
- **Sort Options**: Sort by name, credit score, loan amount, or remaining balance
- **Quick Overview**: See key metrics at a glance including loan amounts, credit scores, and ratings

### 👤 Profile Tab
- **Business Owner Information**: Name, credit score, contact details
- **Business Details**: Description, address, founding date, employee count
- **Loan Information**: Amount, interest rate, payment progress, repayment cycle
- **Visual Progress**: Loan repayment progress bar and status indicators

### 📄 Documents Tab
- **Bank Statements**: Track latest submissions and next due dates
- **Tax Returns**: Monitor compliance and upcoming deadlines
- **Other Documents**: Business plans, licenses, certifications
- **Upload/Download**: Replace existing documents and download for review
- **Status Tracking**: Visual indicators for overdue, due soon, and compliant documents

### 📊 Market Data Tab
- **Google Reviews**: Rating, review count, and performance analysis
- **Yelp Reviews**: Comprehensive review data and trends
- **Competitor Analysis**: Compare ratings with nearby restaurants
- **Market Insights**: Performance summaries and competitive positioning

### 💡 360° Insight Tab
- **Risk Assessment**: AI-powered risk scoring based on multiple factors
- **Key Insights**: Automated analysis of credit, loan performance, and market data
- **Recommendations**: Actionable advice based on risk level
- **Performance Trends**: Visual representation of loan and market metrics
- **Review Schedule**: Automated scheduling based on risk assessment

## Restaurant Examples

The application includes 5 diverse restaurant examples:

1. **Sakura Sushi & Grill** (Japanese) - $250,000 loan, 785 credit score
2. **La Trattoria Bella** (Italian) - $180,000 loan, 720 credit score
3. **Spice Garden Indian Cuisine** (Indian) - $120,000 loan, 750 credit score
4. **Le Bistro Français** (French) - $300,000 loan, 780 credit score
5. **Taco Fiesta Mexicana** (Mexican) - $95,000 loan, 735 credit score

## Technology Stack

- **Frontend**: React 18 with modern hooks
- **Styling**: Tailwind CSS for responsive design
- **Icons**: Lucide React for consistent iconography
- **Routing**: React Router for navigation
- **Build Tool**: Create React App

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd restaurant-loan-monitor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Usage

### Navigation
- **Home**: View all restaurants in the directory
- **Restaurant Profile**: Click on any restaurant card to view detailed information
- **Tab Navigation**: Switch between Profile, Documents, Market Data, and 360° Insight

### Document Management
- **Upload**: Click "Upload New" to add new documents
- **Download**: Click "Download" to save documents locally
- **Replace**: Use "Replace" button to update existing documents

### Risk Assessment
The 360° Insight tab automatically calculates risk scores based on:
- Credit score (40% weight)
- Loan repayment progress (30% weight)
- Market performance (30% weight)

## Customization

### Adding New Restaurants
Edit `src/data/restaurants.js` to add new restaurant entries with the same data structure.

### Modifying Risk Calculations
Update the risk scoring algorithm in `src/components/tabs/InsightTab.js` to adjust weights and thresholds.

### Styling Changes
Modify `src/index.css` and `tailwind.config.js` to customize colors, spacing, and design elements.

## File Structure

```
src/
├── components/
│   ├── tabs/
│   │   ├── ProfileTab.js
│   │   ├── DocumentsTab.js
│   │   ├── MarketDataTab.js
│   │   └── InsightTab.js
│   ├── Directory.js
│   ├── Header.js
│   └── RestaurantProfile.js
├── data/
│   └── restaurants.js
├── App.js
├── index.js
└── index.css
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or support, please open an issue in the repository or contact the development team.

---

**Built with ❤️ for banking professionals who care about small business success**

