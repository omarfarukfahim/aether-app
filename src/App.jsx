import React, { useState, useEffect } from 'react';

// --- HELPER DATA & FUNCTIONS ---
// In a real application, this data would come from the NASA API.
const mockApiData = {
  "Midwest, USA": {
    "Wheat": {
      metrics: { pm25: '45.2', ozone: '68.5', aod: '0.35', temp: '28°C', wind: '12 km/h', humidity: '65%' },
      risk: "Moderate Risk",
      riskLevel: "moderate",
      recommendations: [
        { text: "Apply protective foliar spray within 24 hours", priority: "Medium Priority", priorityLevel: "medium" },
        { text: "Increase irrigation frequency by 15%", priority: "Medium Priority", priorityLevel: "medium" },
        { text: "Monitor crop health closely for signs of stress", priority: "Low Priority", priorityLevel: "low" },
      ]
    },
    "Corn": {
      metrics: { pm25: '38.7', ozone: '72.1', aod: '0.31', temp: '30°C', wind: '10 km/h', humidity: '70%' },
      risk: "Low Risk",
      riskLevel: "low",
      recommendations: [
        { text: "Standard irrigation and nutrient protocols are sufficient.", priority: "Low Priority", priorityLevel: "low" },
        { text: "Continue routine pest monitoring.", priority: "Low Priority", priorityLevel: "low" },
      ]
    }
  },
  "California, USA": {
    "Soybeans": {
      metrics: { pm25: '65.1', ozone: '82.4', aod: '0.55', temp: '32°C', wind: '15 km/h', humidity: '55%' },
      risk: "Moderate Risk",
      riskLevel: "moderate",
      recommendations: [
        { text: "Monitor for signs of ozone damage on leaves (stippling).", priority: "Medium Priority", priorityLevel: "medium" },
        { text: "Ensure soil moisture is optimal to improve plant resilience.", priority: "Medium Priority", priorityLevel: "medium" },
      ]
    },
     "Cotton": {
      metrics: { pm25: '71.3', ozone: '85.0', aod: '0.60', temp: '34°C', wind: '18 km/h', humidity: '45%' },
      risk: "High Risk",
      riskLevel: "high",
      recommendations: [
        { text: "Critical: Increase irrigation immediately to combat heat stress.", priority: "High Priority", priorityLevel: "high" },
        { text: "Consider application of kaolin clay as a sun protectant.", priority: "Medium Priority", priorityLevel: "medium" },
      ]
    }
  },
  "Iowa, USA": {
      "Corn": {
          metrics: { pm25: '25.5', ozone: '55.2', aod: '0.22', temp: '26°C', wind: '14 km/h', humidity: '78%' },
          risk: "Low Risk",
          riskLevel: "low",
          recommendations: [
              { text: "Excellent growing conditions. Monitor for fungal growth due to high humidity.", priority: "Low Priority", priorityLevel: "low" },
              { text: "Ensure proper field drainage.", priority: "Low Priority", priorityLevel: "low" },
          ]
      },
      "Soybeans": {
          metrics: { pm25: '28.1', ozone: '58.0', aod: '0.25', temp: '27°C', wind: '13 km/h', humidity: '75%' },
          risk: "Low Risk",
          riskLevel: "low",
          recommendations: [
              { text: "Optimal conditions. Continue standard growth protocol.", priority: "Low Priority", priorityLevel: "low" },
          ]
      }
  },
  "Kansas, USA": {
      "Wheat": {
          metrics: { pm25: '52.8', ozone: '75.6', aod: '0.45', temp: '31°C', wind: '20 km/h', humidity: '50%' },
          risk: "Moderate Risk",
          riskLevel: "moderate",
          recommendations: [
              { text: "High winds may increase soil erosion. Check soil cover.", priority: "Medium Priority", priorityLevel: "medium" },
              { text: "Monitor for heat stress during pollination stage.", priority: "Medium Priority", priorityLevel: "medium" },
          ]
      }
  },
  "Nebraska, USA": {
      "Corn": {
          metrics: { pm25: '33.4', ozone: '62.1', aod: '0.28', temp: '29°C', wind: '16 km/h', humidity: '68%' },
          risk: "Low Risk",
          riskLevel: "low",
           recommendations: [
              { text: "Good conditions. Ensure nutrient levels are maintained for optimal growth.", priority: "Low Priority", priorityLevel: "low" },
          ]
      },
       "Sorghum": {
          metrics: { pm25: '41.0', ozone: '70.2', aod: '0.33', temp: '32°C', wind: '19 km/h', humidity: '60%' },
          risk: "Moderate Risk",
          riskLevel: "moderate",
           recommendations: [
              { text: "Elevated ozone. Monitor for leaf discoloration.", priority: "Medium Priority", priorityLevel: "medium" },
          ]
      }
  },
   "Texas, USA": {
       "Cotton": {
           metrics: { pm25: '58.2', ozone: '79.5', aod: '0.50', temp: '36°C', wind: '22 km/h', humidity: '40%' },
           risk: "High Risk",
           riskLevel: "high",
           recommendations: [
               { text: "Extreme heat warning. Maximize irrigation and monitor for wilting.", priority: "High Priority", priorityLevel: "high" },
               { text: "Dust levels are high. Check irrigation systems for clogging.", priority: "Medium Priority", priorityLevel: "medium" },
           ]
       }
   },
   "Mato Grosso, Brazil": {
       "Soybeans": {
           metrics: { pm25: '40.5', ozone: '65.0', aod: '0.40', temp: '33°C', wind: '10 km/h', humidity: '85%' },
           risk: "Moderate Risk",
           riskLevel: "moderate",
           recommendations: [
               { text: "High humidity and PM2.5 increase risk of soybean rust. Proactive fungicide application advised.", priority: "Medium Priority", priorityLevel: "medium" },
               { text: "Ensure good air circulation through canopy.", priority: "Low Priority", priorityLevel: "low" },
           ]
       }
   },
   "São Paulo, Brazil": {
       "Sugarcane": {
            metrics: { pm25: '68.9', ozone: '81.2', aod: '0.58', temp: '31°C', wind: '12 km/h', humidity: '70%' },
            risk: "Moderate Risk",
            riskLevel: "moderate",
            recommendations: [
                { text: "Ozone levels nearing damaging thresholds for sugarcane. Monitor older leaves for signs of bleaching.", priority: "Medium Priority", priorityLevel: "medium" },
                { text: "Haze may reduce photosynthesis. Ensure optimal nutrient availability.", priority: "Medium Priority", priorityLevel: "medium" },
            ]
       },
       "Coffee": {
            metrics: { pm25: '35.1', ozone: '60.5', aod: '0.38', temp: '25°C', wind: '8 km/h', humidity: '75%' },
            risk: "Low Risk",
            riskLevel: "low",
            recommendations: [
                { text: "Conditions are favorable. Monitor for coffee leaf rust but immediate action is not required.", priority: "Low Priority", priorityLevel: "low" },
            ]
       }
   }
};

// --- STYLES ---
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
    @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css');
    
    body {
      font-family: 'Inter', sans-serif;
      overflow-x: hidden;
      background-color: #020617; /* Fallback for gradient */
    }
    
    .animation-delay-2000 { animation-delay: 2s; }
    .animation-delay-4000 { animation-delay: 4s; }
    
    .glow { box-shadow: 0 0 15px rgba(59, 130, 246, 0.5); }
    .hover-glow:hover { box-shadow: 0 0 20px rgba(59, 130, 246, 0.7); }

    @keyframes pulse-slow {
      50% { opacity: .5; }
    }
    .animate-pulse-slow {
       animation: pulse-slow 6s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
    .recommendation-enter {
        opacity: 0;
        transform: translateY(10px);
        transition: opacity 300ms ease-in-out, transform 300ms ease-in-out;
    }
    .recommendation-enter-active {
        opacity: 1;
        transform: translateY(0);
    }
  `}</style>
);


// --- UI COMPONENTS ---

const Header = () => (
  <header className="relative z-10 px-6 py-8">
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
      <div className="flex items-center space-x-3">
        <div className="bg-gradient-to-r from-blue-400 to-emerald-400 p-3 rounded-2xl shadow-2xl glow">
          <i className="fas fa-globe text-white text-xl drop-shadow-lg"></i>
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            Aether
          </h1>
          <p className="text-blue-200 text-sm">AI-Driven Air Quality Intelligence</p>
        </div>
      </div>
      
      <button className="bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-6 py-3 rounded-full font-semibold shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105">
        Launch Demo
      </button>
    </div>
  </header>
);

const HeroSection = () => (
  <div className="text-center mb-20">
    <div className="inline-block bg-gradient-to-r from-blue-500/20 to-emerald-500/20 backdrop-blur-sm rounded-full px-6 py-2 mb-6 border border-white/10">
      <span className="text-blue-200 flex items-center space-x-2">
        <i className="fas fa-bolt h-4 w-4"></i>
        <span>Powered by NASA & Gemini AI</span>
      </span>
    </div>
    
    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-white via-blue-100 to-emerald-100 bg-clip-text text-transparent mb-6 leading-tight">
      Protect Crops. Secure Food. Save Lives.
    </h2>
    
    <p className="text-lg md:text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
      Aether harnesses the power of artificial intelligence and satellite technology to forecast air quality impacts on agriculture, 
      empowering farmers worldwide to make data-driven decisions that optimize yields and ensure food security.
    </p>
  </div>
);

const ConfigurationPanel = ({ location, setLocation, crop, setCrop }) => (
  <div className="lg:col-span-1">
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 p-8 shadow-2xl hover-glow h-full">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
        <i className="fas fa-map-marker-alt h-6 w-6 mr-2"></i>
        Farm Configuration
      </h3>
      
      <div className="space-y-6">
        <div>
          <label className="block text-blue-200 font-medium mb-3">Location</label>
          <select 
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
          >
            {Object.keys(mockApiData).map(loc => (
                <option key={loc} className="bg-slate-800">{loc}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-blue-200 font-medium mb-3">Crop Type</label>
          <select 
            value={crop}
            onChange={(e) => setCrop(e.target.value)}
            className="w-full bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
          >
             {Object.keys(mockApiData[location] || {}).map(cropType => (
              <option key={cropType} className="bg-slate-800">{cropType}</option>
            ))}
          </select>
        </div>
        
        <div className="bg-white/5 rounded-2xl p-4 border border-white/10 mt-auto">
          <div className="flex items-center space-x-2 text-blue-200">
            <i className="fas fa-bullseye h-5 w-5"></i>
            <span className="font-medium">Precision Targeting</span>
          </div>
          <p className="text-blue-100 text-sm mt-2">
            Hyper-local forecasts using NASA TEMPO & MERRA-2 data.
          </p>
        </div>
      </div>
    </div>
  </div>
);

const MetricCard = ({ icon, label, value, unit, iconColor }) => (
  <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300">
    <div className="flex items-center space-x-3 mb-3">
      <i className={`fas ${icon} ${iconColor} h-6 w-6`}></i>
      <span className="text-blue-200 text-sm font-medium">{label}</span>
    </div>
    <p className="text-2xl font-bold text-white mb-1">{value}</p>
    {unit && <p className="text-blue-300 text-xs" dangerouslySetInnerHTML={{ __html: unit }}></p>}
  </div>
);

const RiskAssessment = ({ data, location, crop, onGenerate, isGenerating }) => {
    const riskColorClasses = {
        low: "from-green-500 to-emerald-500",
        moderate: "from-yellow-500 to-amber-500",
        high: "from-red-500 to-rose-500",
    };
    
    const priorityColorClasses = {
        low: "bg-green-500/30 text-green-200",
        medium: "bg-yellow-500/30 text-yellow-200",
        high: "bg-red-500/30 text-red-200",
    };

    const riskLevel = data.riskLevel || 'moderate';
    
    return (
        <div className={`bg-gradient-to-r ${riskColorClasses[riskLevel]} rounded-3xl p-8 shadow-2xl border border-white/20 hover-glow transition-all duration-300`}>
            <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-6">
                <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Crop Impact Risk Assessment</h3>
                    <p className="text-white/80">
                        For <span className="font-semibold text-white">{crop}</span> in <span className="font-semibold text-white">{location}</span>
                    </p>
                </div>
                 <div className="flex items-center gap-4 bg-white/20 rounded-2xl p-3">
                    <i className="fas fa-exclamation-triangle text-white h-8 w-8"></i>
                    <span className="text-white font-bold text-lg">{data.risk}</span>
                </div>
            </div>
            <div className="space-y-4 mb-6">
                {isGenerating && (
                    <div className="flex justify-center items-center p-4 bg-white/10 rounded-2xl">
                        <i className="fas fa-spinner fa-spin text-white h-6 w-6 mr-3"></i>
                        <span className="text-white font-medium">Generating AI-powered recommendations...</span>
                    </div>
                )}
                {!isGenerating && data.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-white/10 rounded-2xl recommendation-enter recommendation-enter-active">
                        <div className="flex-shrink-0 mt-1">
                            <i className="fas fa-shield-alt text-white h-5 w-5"></i>
                        </div>
                        <div className="flex-1">
                            <p className="text-white font-medium">{rec.text}</p>
                            <span className={`text-xs px-2 py-1 rounded-full mt-2 inline-block ${priorityColorClasses[rec.priorityLevel]}`}>
                                {rec.priority}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
             <button 
                onClick={onGenerate}
                disabled={isGenerating}
                className="w-full bg-white/20 backdrop-blur-sm text-white font-bold py-3 px-4 rounded-2xl hover:bg-white/30 disabled:bg-white/10 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2"
            >
                <span>✨ Generate AI Action Plan</span>
            </button>
        </div>
    );
};

const MainDashboard = ({ data, onGenerate, isGenerating }) => (
  <div className="lg:col-span-2 space-y-8">
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 p-8 shadow-2xl hover-glow">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-2xl font-bold text-white">Real-Time Air Quality</h3>
        <div className="flex items-center space-x-2 text-blue-200">
          <i className="fas fa-cloud-upload-alt h-5 w-5"></i>
          <span className="text-sm">Updated 2 min ago</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        <MetricCard icon="fa-smog" label="PM2.5" value={data.metrics.pm25} unit="µg/m³" iconColor="text-blue-300"/>
        <MetricCard icon="fa-sun" label="Ozone" value={data.metrics.ozone} unit="ppb" iconColor="text-orange-300"/>
        <MetricCard icon="fa-eye" label="AOD" value={data.metrics.aod} iconColor="text-purple-300"/>
        <MetricCard icon="fa-thermometer-half" label="Temperature" value={data.metrics.temp} iconColor="text-red-300"/>
        <MetricCard icon="fa-wind" label="Wind Speed" value={data.metrics.wind} iconColor="text-cyan-300"/>
        <MetricCard icon="fa-tint" label="Humidity" value={data.metrics.humidity} iconColor="text-green-300"/>
      </div>
    </div>

    <RiskAssessment 
        data={data} 
        location={data.location} 
        crop={data.crop} 
        onGenerate={onGenerate}
        isGenerating={isGenerating}
    />
  </div>
);

const FeatureCard = ({ icon, title, description, gradient }) => (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 p-6 shadow-2xl hover:border-white/30 transition-all duration-300 hover:-translate-y-1">
        <div className={`w-14 h-14 ${gradient} rounded-2xl flex items-center justify-center mb-4`}>
            <i className={`fas ${icon} text-white text-xl`}></i>
        </div>
        <h4 className="text-xl font-bold text-white mb-3">{title}</h4>
        <p className="text-blue-200 text-sm leading-relaxed">{description}</p>
    </div>
);

const FeaturesSection = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        <FeatureCard icon="fa-globe" title="NASA Earth Data Integration" description="Real-time satellite data from MODIS, VIIRS & TEMPO" gradient="bg-gradient-to-r from-blue-500 to-cyan-500"/>
        <FeatureCard icon="fa-brain" title="AI-Powered Predictions" description="Ensemble ML models with 95%+ accuracy for crop-specific forecasts" gradient="bg-gradient-to-r from-purple-500 to-pink-500"/>
        <FeatureCard icon="fa-mobile-alt" title="Farmer-Friendly Mobile App" description="Plain-language alerts accessible to all farmers globally" gradient="bg-gradient-to-r from-green-500 to-emerald-500"/>
        <FeatureCard icon="fa-chart-bar" title="Policy Dashboard" description="Interactive maps and analytics for agricultural agencies" gradient="bg-gradient-to-r from-orange-500 to-red-500"/>
    </div>
);

const ImpactStat = ({ value, label }) => (
    <div className="space-y-2">
        <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            {value}
        </div>
        <div className="text-blue-200 font-medium">{label}</div>
    </div>
);

const ImpactStatsSection = () => (
    <div className="bg-gradient-to-r from-blue-500/20 to-emerald-500/20 backdrop-blur-lg rounded-3xl border border-white/20 p-12 text-center mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <ImpactStat value="95%+" label="Prediction Accuracy" />
            <ImpactStat value="50K+" label="Farmers Protected" />
            <ImpactStat value="120+" label="Countries Served" />
            <ImpactStat value="30%" label="Average Yield Increase" />
        </div>
    </div>
);

const CTASection = () => (
    <div className="text-center">
        <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-blue-100 to-emerald-100 bg-clip-text text-transparent mb-6">
            Ready to Transform Your Farming?
        </h3>
        <p className="text-lg md:text-xl text-blue-200 mb-8 max-w-3xl mx-auto">
            Join the agricultural revolution with Aether's cutting-edge AI platform. Protect your crops, optimize yields, and contribute to global food security.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105">
                Start Free Trial
            </button>
            <button className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
                Contact Sales
            </button>
        </div>
    </div>
);

const Footer = () => (
    <footer className="relative z-10 border-t border-white/10 mt-20 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="flex justify-center items-center space-x-3 mb-6">
                <div className="bg-gradient-to-r from-blue-400 to-emerald-400 p-2 rounded-xl">
                    <i className="fas fa-globe text-white text-lg"></i>
                </div>
                <span className="text-2xl font-bold text-white">Aether</span>
            </div>
            <p className="text-blue-200 mb-6">
                AI-Driven Air Quality Forecasting for Agricultural Resilience
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-blue-300 text-sm">
                <span>© 2025 Aether Technologies</span>
                <span className="hidden sm:inline">•</span>
                <span>Supporting UN Sustainable Development Goals 2 & 13</span>
                 <span className="hidden sm:inline">•</span>
                <span>NASA Earth Observation Data Partner</span>
            </div>
        </div>
    </footer>
);


// --- MAIN APP COMPONENT ---

export default function App() {
  const [location, setLocation] = useState("Midwest, USA");
  const [crop, setCrop] = useState("Wheat");
  const [dashboardData, setDashboardData] = useState(mockApiData[location][crop]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState(null);

  // This effect simulates fetching data from an API when location or crop changes.
  useEffect(() => {
    const availableCropsForLocation = Object.keys(mockApiData[location] || {});
    const currentCropIsValid = availableCropsForLocation.includes(crop);
    
    const newCrop = currentCropIsValid ? crop : availableCropsForLocation[0] || "";
    if (newCrop !== crop) {
        setCrop(newCrop);
    }

    if (newCrop && mockApiData[location] && mockApiData[location][newCrop]) {
        const newData = mockApiData[location][newCrop];
        setDashboardData({ ...newData, location, crop: newCrop });
    }
    
  }, [location, crop]); 

  const handleGenerateActionPlan = async () => {
      setIsGenerating(true);
      setGenerationError(null);

      const systemPrompt = "You are an expert agronomist and agricultural scientist. Your goal is to provide clear, actionable advice to farmers based on environmental data.";
      const userQuery = `
          Based on the following data for a farm in ${dashboardData.location} growing ${dashboardData.crop}:
          - PM2.5: ${dashboardData.metrics.pm25} µg/m³
          - Ozone: ${dashboardData.metrics.ozone} ppb
          - Temperature: ${dashboardData.metrics.temp}
          - Wind Speed: ${dashboardData.metrics.wind}
          - Humidity: ${dashboardData.metrics.humidity}
          - Overall Risk Level: ${dashboardData.risk}

          Generate a list of exactly 3 concise, prioritized recommendations for a farmer. For each recommendation, briefly explain the 'why' behind it, linking it to the provided data.
          Return the response ONLY as a valid JSON array of objects. Each object must have three keys: "text" (the recommendation string), "priority" (a string like 'High Priority'), and "priorityLevel" (a string of 'high', 'medium', or 'low').
          Do not include any other text, markdown formatting, or explanations outside of the JSON array.
      `;

      try {
          const apiKey = ""; // API key is automatically handled by the environment.
          const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

          const payload = {
              contents: [{ parts: [{ text: userQuery }] }],
              systemInstruction: {
                  parts: [{ text: systemPrompt }]
              },
          };

          const response = await fetch(apiUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload)
          });
          
          if (!response.ok) {
              throw new Error(`API call failed with status: ${response.status}`);
          }

          const result = await response.json();
          const candidate = result.candidates?.[0];

          if (candidate && candidate.content?.parts?.[0]?.text) {
              const rawText = candidate.content.parts[0].text;
              // Clean the text in case the model returns it with markdown fences
              const cleanedText = rawText.replace(/^```json\n?/, '').replace(/\n?```$/, '');
              const newRecommendations = JSON.parse(cleanedText);
              setDashboardData(prevData => ({ ...prevData, recommendations: newRecommendations }));
          } else {
              throw new Error("Invalid response structure from API.");
          }

      } catch (error) {
          console.error("Error generating recommendations:", error);
          setGenerationError("Failed to generate AI recommendations. Please try again.");
          // Optionally revert to mock data on failure
          setDashboardData(prevData => ({ ...prevData, recommendations: mockApiData[prevData.location][prevData.crop].recommendations }));
      } finally {
          setIsGenerating(false);
      }
  };


  return (
    <>
      <GlobalStyles />
      <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-emerald-900 text-white min-h-screen">
        <div className="fixed inset-0 overflow-hidden -z-10">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse-slow animation-delay-4000"></div>
        </div>

        <Header />

        <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
          <HeroSection />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            <ConfigurationPanel 
              location={location} 
              setLocation={setLocation}
              crop={crop}
              setCrop={setCrop}
            />
            {dashboardData && (
                <MainDashboard 
                    data={dashboardData} 
                    onGenerate={handleGenerateActionPlan}
                    isGenerating={isGenerating}
                />
            )}
          </div>
            {generationError && (
                <div className="text-center mb-8 bg-red-500/20 text-red-300 p-4 rounded-2xl border border-red-400/30 max-w-4xl mx-auto">
                    <i className="fas fa-exclamation-circle mr-2"></i> {generationError}
                </div>
            )}
          <FeaturesSection />
          <ImpactStatsSection />
          <CTASection />
        </main>
        
        <Footer />
      </div>
    </>
  );
}
