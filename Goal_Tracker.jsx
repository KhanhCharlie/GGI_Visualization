import React, { useState, useEffect, useMemo } from 'react';
import { 
  Target, 
  Users, 
  CheckCircle2, 
  AlertCircle, 
  BarChart3, 
  ChevronDown, 
  ChevronUp, 
  Filter,
  BrainCircuit,
  ShieldCheck,
  UserCog,
  Bug,
  BookOpen,
  Search,
  Save,
  XCircle
} from 'lucide-react';

// --- DATA STRUCTURE FROM PDF ---
const STRATEGY_AREAS = {
  AI_TRANSFORMATION: "AI Transformation",
  USER_KNOWLEDGE: "User Knowledge",
  ORG_ENHANCEMENT: "Organizational Enhancement",
  QA: "QA",
  SECURITY: "Security Compliance"
};

const PICS = ["Charlie", "Dave", "Naomi", "Cindy", "Cherry"];

const INITIAL_DATA = [
  {
    id: "area-1",
    title: STRATEGY_AREAS.AI_TRANSFORMATION,
    icon: BrainCircuit,
    color: "bg-blue-100 text-blue-700",
    goals: [
      {
        id: "g-1-1",
        title: "Goal #1: Enhance Engineering capabilities",
        pic: "Charlie",
        subGoals: [
          { name: "Goal 1.1: AI SDLC team formulation", details: "Representative from all departments" },
          { name: "Goal 1.2: AI Engineer transformation", details: "At least 1 from each department" },
          { name: "Goal 1.3: AI PdM development initiative", details: "" }
        ],
        indicators: [
          { id: "gi-1-1-1", label: "DM Nomination for AI SDLC", target: "1 member/DM & 80% commit", type: "percentage", value: 0 },
          { id: "gi-1-1-2", label: "Team Charter Completion", target: "80% completion", type: "percentage", value: 0 },
          { id: "gi-1-1-3", label: "Project Adherence to AI SDLC", target: "80% of targeted projects", type: "percentage", value: 0 },
          { id: "gi-1-2-1", label: "AI Engineer Training Completion", target: "80% of nominated members", type: "percentage", value: 0 },
          { id: "gi-1-2-2", label: "AI Product Feature Contribution", target: "Feature involves new AI Engineer", type: "status", status: "Pending" },
          { id: "gi-1-3-1", label: "PdM Monthly Knowledge Sharing", target: "3 internal PdMs conduct sharing", type: "count", value: 0, max: 3 },
          { id: "gi-1-3-2", label: "PdM Training Completion", target: "3 internal PdMs complete 100%", type: "count", value: 0, max: 3 },
        ]
      },
      {
        id: "g-1-2",
        title: "Goal #2: Promote AI first culture",
        pic: "Charlie",
        subGoals: [
          { name: "Goal 2.1: AI Culture Hero (quarterly)", details: "" },
          { name: "Goal 2.2: Monthly AI Guild sharing (MAH)", details: "" },
          { name: "Goal 2.3: AI Hackathon (semi-annually)", details: "" }
        ],
        indicators: [
          { id: "gi-2-1-1", label: "All DMs nominate AI culture hero", target: "100% Nomination", type: "status", status: "Pending" },
          { id: "gi-2-1-2", label: "Heroes Selected", target: "1-3 heroes selected", type: "count", value: 0, max: 3 },
          { id: "gi-2-2-1", label: "Guild Session Satisfaction", target: "80% scores 4 or 5", type: "percentage", value: 0 },
          { id: "gi-2-3-1", label: "Hackathon Participation Rate", target: "20% of engineers", type: "percentage", value: 0 },
          { id: "gi-2-3-2", label: "Project Continuation Rate", target: "2 sponsored projects", type: "count", value: 0, max: 2 },
        ]
      }
    ]
  },
  {
    id: "area-2",
    title: STRATEGY_AREAS.USER_KNOWLEDGE,
    icon: BookOpen,
    color: "bg-amber-100 text-amber-700",
    goals: [
      {
        id: "g-2-1",
        title: "Goal 1: Alignment MFV GGI",
        pic: "Dave",
        subGoals: [
          { name: "Goal 1.1: Increase product knowledge for SM/EM", details: "" },
          { name: "Goal 1.2: Create a product knowledge Notion", details: "" }
        ],
        indicators: [
          { id: "gi-d-1-1", label: "SM/EM Sharing Session", target: "1 session per DM nominee", type: "status", status: "Pending" },
          { id: "gi-d-1-2", label: "Product Knowledge/Glossary Creation", target: "Created by product teams", type: "status", status: "Pending" },
        ]
      },
      {
        id: "g-2-2",
        title: "Goal 2: Reach out to the users",
        pic: "Naomi",
        subGoals: [
          { name: "Goal 2.1: Deeper product knowledge sharing", details: "Users behavior, Competitors, Regulations" }
        ],
        indicators: [
          { id: "gi-n-2-1", label: "PdM (G4+) Sharing Session", target: "1 sharing per PdM", type: "status", status: "Pending" }
        ]
      }
    ]
  },
  {
    id: "area-3",
    title: STRATEGY_AREAS.ORG_ENHANCEMENT,
    icon: Users,
    color: "bg-purple-100 text-purple-700",
    goals: [
      {
        id: "g-3-1",
        title: "Goal 1: Maintain attrition rate & satisfaction",
        pic: "Cindy",
        subGoals: [],
        indicators: [
          { id: "gi-c-1-1", label: "Attrition Rate Control", target: "Max 15%", type: "reverse-percentage", value: 15, note: "Lower is better" },
          { id: "gi-c-1-2", label: "eNPS Score", target: "Target: 38-40", type: "range", value: 0, min: 0, max: 100 }
        ]
      },
      {
        id: "g-3-2",
        title: "Goal 2: Enhance recruitment activities",
        pic: "Cindy",
        subGoals: [],
        indicators: [
          { id: "gi-c-2-1", label: "Hiring Result", target: "Toward 100%", type: "percentage", value: 0 }
        ]
      }
    ]
  },
  {
    id: "area-4",
    title: STRATEGY_AREAS.QA,
    icon: Bug,
    color: "bg-red-100 text-red-700",
    goals: [
      {
        id: "g-4-1",
        title: "Goal 1: Production Defect Control",
        pic: "Cherry",
        subGoals: [],
        indicators: [
          { id: "gi-ch-1-1", label: "Sev-1 & Security Incidents", target: "0 incidents", type: "count-reverse", value: 0, note: "Target is 0" },
          { id: "gi-ch-1-2", label: "Sev-2 Defects", target: "Max 2 or reduce 30%", type: "count-reverse", value: 0, note: "Target <= 2" }
        ]
      },
      {
        id: "g-4-2",
        title: "Goal 2: Internal defect control (Dev phase)",
        pic: "Cherry",
        subGoals: [],
        indicators: [
          { id: "gi-ch-2-1", label: "Sev-1/2 Control in Testing", target: "Per project definition", type: "status", status: "Pending" }
        ]
      }
    ]
  },
  {
    id: "area-5",
    title: STRATEGY_AREAS.SECURITY,
    icon: ShieldCheck,
    color: "bg-green-100 text-green-700",
    goals: [
      {
        id: "g-5-1",
        title: "Goal: Ensure MFV security compliance",
        pic: "Naomi",
        subGoals: [],
        indicators: [
          { id: "gi-n-5-1", label: "Black Case Incidents", target: "Zero throughout term", type: "status", status: "Compliant" } // Defaulting to compliant
        ]
      }
    ]
  }
];

// --- HELPER LOGIC ---

const checkIndicatorMet = (i) => {
  if (i.type === 'percentage' && i.value >= 100) return true;
  if (i.type === 'status' && (i.status === 'Achieved' || i.status === 'Compliant')) return true;
  if (i.type === 'count' && i.value >= (i.max || 1)) return true;
  if (i.type === 'count-reverse' && i.value === 0) return true; // Assuming 0 is the "perfect" state
  if (i.type === 'reverse-percentage' && i.value <= 15) return true; // Hardcoded for attrition based on PDF
  return false;
};

const checkIndicatorAtRisk = (i) => {
  if (i.status === 'At Risk' || i.status === 'Non-Compliant') return true;
  if (i.type === 'count-reverse' && i.value > 0) return true; // Any incidents are "Attention Needed"
  return false;
};

// --- COMPONENTS ---

const Header = () => (
  <header className="bg-slate-900 text-white p-6 shadow-lg">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Target className="text-blue-400" /> FY26 Goal Tracker
        </h1>
        <p className="text-slate-400 text-sm mt-1">Evolve to be AI driven user-centric organization</p>
      </div>
      <div className="mt-4 md:mt-0 bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
        <span className="text-xs text-slate-400 uppercase tracking-wider">Current Period</span>
        <div className="font-semibold text-blue-200">1H FY26</div>
      </div>
    </div>
  </header>
);

const ProgressBar = ({ value, max = 100, color = "bg-blue-600", reverse = false }) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  
  return (
    <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden">
      <div 
        className={`h-full ${color} transition-all duration-500 ease-out`} 
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

const StatusBadge = ({ status }) => {
  const styles = {
    "Pending": "bg-gray-100 text-gray-600 border-gray-200",
    "In Progress": "bg-blue-50 text-blue-600 border-blue-200",
    "Achieved": "bg-green-50 text-green-600 border-green-200",
    "At Risk": "bg-red-50 text-red-600 border-red-200",
    "Compliant": "bg-green-100 text-green-700 border-green-300",
    "Non-Compliant": "bg-red-100 text-red-700 border-red-300",
  };
  
  return (
    <span className={`px-2 py-1 rounded-md text-xs font-medium border ${styles[status] || styles["Pending"]}`}>
      {status}
    </span>
  );
};

const IndicatorControl = ({ indicator, onChange }) => {
  const handleValueChange = (e) => {
    onChange(indicator.id, { ...indicator, value: parseInt(e.target.value) || 0 });
  };

  const handleStatusChange = (e) => {
    onChange(indicator.id, { ...indicator, status: e.target.value });
  };

  if (indicator.type === 'percentage') {
    return (
      <div className="w-full space-y-2">
        <div className="flex justify-between text-sm text-slate-600">
          <span>Current: {indicator.value}%</span>
          <span>Target: {indicator.target}</span>
        </div>
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={indicator.value} 
          onChange={handleValueChange}
          className="w-full accent-blue-600 cursor-pointer"
        />
        <ProgressBar value={indicator.value} />
      </div>
    );
  }

  if (indicator.type === 'count') {
    return (
      <div className="w-full space-y-2">
        <div className="flex justify-between text-sm text-slate-600">
          <span>Current: {indicator.value}</span>
          <span>Target: {indicator.target}</span>
        </div>
        <div className="flex items-center gap-2">
          <input 
            type="number" 
            min="0"
            max={indicator.max || 100}
            value={indicator.value} 
            onChange={handleValueChange}
            className="border rounded px-2 py-1 w-20 text-sm"
          />
           <div className="flex-grow">
             <ProgressBar value={indicator.value} max={indicator.max} />
           </div>
        </div>
      </div>
    );
  }

  if (indicator.type === 'count-reverse') {
      return (
        <div className="w-full space-y-2">
            <div className="flex justify-between text-sm text-slate-600">
            <span>Count: {indicator.value}</span>
            <span>{indicator.note}</span>
            </div>
            <input 
                type="number" 
                min="0"
                value={indicator.value} 
                onChange={handleValueChange}
                className="border rounded px-2 py-1 w-full text-sm"
            />
            {indicator.value > 0 ? (
                <div className="text-xs text-orange-600 font-medium flex items-center gap-1">
                    <AlertCircle size={12}/> Needs Attention
                </div>
            ) : (
                <div className="text-xs text-green-600 font-medium flex items-center gap-1">
                    <CheckCircle2 size={12}/> On Target
                </div>
            )}
        </div>
      );
  }

  if (indicator.type === 'status') {
    return (
      <div className="w-full flex items-center justify-between gap-4">
        <span className="text-sm text-slate-600 truncate flex-grow" title={indicator.target}>Target: {indicator.target}</span>
        <select 
          value={indicator.status} 
          onChange={handleStatusChange}
          className="border rounded px-2 py-1 text-sm bg-white cursor-pointer"
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Achieved">Achieved</option>
          <option value="At Risk">At Risk</option>
          {indicator.label.includes("Black Case") && (
             <>
                <option value="Compliant">Compliant</option>
                <option value="Non-Compliant">Non-Compliant</option>
             </>
          )}
        </select>
      </div>
    );
  }

  return <div className="text-sm text-gray-400">Configuration needed</div>;
};

const GoalCard = ({ goal, onUpdateIndicator, forceExpand = false }) => {
  const [expanded, setExpanded] = useState(forceExpand);

  useEffect(() => {
    if (forceExpand) setExpanded(true);
  }, [forceExpand]);

  const completedIndicators = goal.indicators.filter(checkIndicatorMet).length;
  const totalIndicators = goal.indicators.length;
  const progressPercent = Math.round((completedIndicators / totalIndicators) * 100) || 0;

  return (
    <div className={`bg-white rounded-lg shadow-sm border overflow-hidden mb-4 transition-all hover:shadow-md ${forceExpand ? 'border-blue-300 ring-1 ring-blue-100' : 'border-slate-200'}`}>
      <div 
        className="p-4 flex flex-col md:flex-row md:items-center justify-between cursor-pointer bg-slate-50 hover:bg-slate-100"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex-grow">
            <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-slate-800">{goal.title}</h3>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 font-medium">PIC: {goal.pic}</span>
            </div>
            {goal.subGoals.length > 0 && (
                <div className="text-xs text-slate-500 line-clamp-1">
                    includes: {goal.subGoals.map(sg => sg.name.split(':')[0]).join(', ')}
                </div>
            )}
        </div>
        
        <div className="flex items-center gap-4 mt-3 md:mt-0">
            <div className="flex flex-col items-end">
                <span className="text-xs text-slate-400 font-medium">Goal Completion</span>
                <div className="w-24 h-1.5 bg-slate-200 rounded-full mt-1">
                    <div className="h-full bg-blue-500 rounded-full" style={{width: `${progressPercent}%`}}></div>
                </div>
            </div>
            {expanded ? <ChevronUp className="text-slate-400" size={20}/> : <ChevronDown className="text-slate-400" size={20}/>}
        </div>
      </div>

      {expanded && (
        <div className="p-4 border-t border-slate-100">
            {/* Subgoals List - Only show if not in filter mode (to reduce noise) or if requested */}
            {!forceExpand && goal.subGoals.length > 0 && (
                <div className="mb-6 bg-blue-50/50 p-3 rounded-md">
                    <h4 className="text-xs font-bold text-blue-700 uppercase mb-2 tracking-wide">Key Objectives</h4>
                    <ul className="space-y-1">
                        {goal.subGoals.map((sg, idx) => (
                            <li key={idx} className="text-sm text-slate-700 flex gap-2">
                                <span className="text-blue-400">•</span>
                                <span>
                                    <span className="font-medium">{sg.name}</span>
                                    {sg.details && <span className="text-slate-500 text-xs ml-1">- {sg.details}</span>}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Indicators Tracker */}
            <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase mb-3 flex items-center gap-2">
                    <BarChart3 size={14}/> {forceExpand ? "Matching Indicators" : "Goal Indicators (Tracking)"}
                </h4>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
                    {goal.indicators.map((ind) => (
                        <div key={ind.id} className="border border-slate-100 rounded-lg p-3 bg-white shadow-sm hover:border-blue-200 transition-colors">
                            <div className="flex justify-between items-start mb-2">
                                <span className="font-medium text-sm text-slate-800">{ind.label}</span>
                                {ind.type === 'status' && <StatusBadge status={ind.status} />}
                            </div>
                            <IndicatorControl indicator={ind} onChange={onUpdateIndicator} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

const DashboardStats = ({ data, currentFilter, onSetFilter }) => {
    const allGoals = data.flatMap(area => area.goals);
    const totalGoals = allGoals.length;
    
    let totalIndicators = 0;
    let completedIndicators = 0;
    let atRisk = 0;

    allGoals.forEach(g => {
        g.indicators.forEach(i => {
            totalIndicators++;
            if (checkIndicatorMet(i)) completedIndicators++;
            if (checkIndicatorAtRisk(i)) atRisk++;
        });
    });

    const completionRate = Math.round((completedIndicators / totalIndicators) * 100) || 0;

    const handleFilterClick = (filterType) => {
        // Toggle off if already selected, otherwise set new
        onSetFilter(currentFilter === filterType ? "All" : filterType);
    };

    const getCardStyle = (filterType) => {
        const base = "bg-white p-4 rounded-xl shadow-sm border transition-all cursor-pointer select-none hover:shadow-md active:scale-95";
        if (currentFilter === filterType) {
            if (filterType === 'Met') return `${base} border-green-500 ring-2 ring-green-100 bg-green-50`;
            if (filterType === 'AtRisk') return `${base} border-red-500 ring-2 ring-red-100 bg-red-50`;
        }
        return `${base} border-slate-200 hover:border-blue-300`;
    };

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><Target size={20}/></div>
                    <span className="text-sm text-slate-500 font-medium">Total Goals</span>
                </div>
                <div className="text-2xl font-bold text-slate-800">{totalGoals}</div>
            </div>

            <div 
                className={getCardStyle('Met')} 
                onClick={() => handleFilterClick('Met')}
                title="Click to see completed items"
            >
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-green-100 rounded-lg text-green-600"><CheckCircle2 size={20}/></div>
                    <span className="text-sm text-slate-500 font-medium">Indicators Met</span>
                </div>
                <div className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    {completedIndicators} 
                    <span className="text-sm text-slate-400 font-normal">/ {totalIndicators}</span>
                    {currentFilter === 'Met' && <span className="text-xs bg-green-200 text-green-800 px-2 py-0.5 rounded-full">Active</span>}
                </div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-purple-100 rounded-lg text-purple-600"><BarChart3 size={20}/></div>
                    <span className="text-sm text-slate-500 font-medium">Completion Rate</span>
                </div>
                <div className="text-2xl font-bold text-slate-800">{completionRate}%</div>
            </div>

            <div 
                className={getCardStyle('AtRisk')}
                onClick={() => handleFilterClick('AtRisk')}
                title="Click to see items needing attention"
            >
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-red-100 rounded-lg text-red-600"><AlertCircle size={20}/></div>
                    <span className="text-sm text-slate-500 font-medium">At Risk</span>
                </div>
                <div className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    {atRisk}
                    {currentFilter === 'AtRisk' && <span className="text-xs bg-red-200 text-red-800 px-2 py-0.5 rounded-full">Active</span>}
                </div>
            </div>
        </div>
    );
};

export default function GoalTrackerApp() {
  const [data, setData] = useState(INITIAL_DATA);
  const [selectedPic, setSelectedPic] = useState("All");
  const [selectedArea, setSelectedArea] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All"); // 'All', 'Met', 'AtRisk'

  useEffect(() => {
    const saved = localStorage.getItem('fy26-goal-data');
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load saved data");
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('fy26-goal-data', JSON.stringify(data));
  }, [data]);

  const handleUpdateIndicator = (goalId, newIndicator) => {
    const newData = data.map(area => ({
        ...area,
        goals: area.goals.map(goal => {
            const exists = goal.indicators.find(i => i.id === newIndicator.id);
            if (exists) {
                return {
                    ...goal,
                    indicators: goal.indicators.map(i => i.id === newIndicator.id ? newIndicator : i)
                };
            }
            return goal;
        })
    }));
    setData(newData);
  };

  const filteredData = useMemo(() => {
    return data.map(area => ({
        ...area,
        goals: area.goals
            .filter(goal => selectedPic === "All" || goal.pic === selectedPic)
            .map(goal => {
                // If specific status filter is active, filter the indicators INSIDE the goal
                if (statusFilter === 'All') return goal;

                const filteredIndicators = goal.indicators.filter(ind => {
                    if (statusFilter === 'Met') return checkIndicatorMet(ind);
                    if (statusFilter === 'AtRisk') return checkIndicatorAtRisk(ind);
                    return true;
                });
                
                return { ...goal, indicators: filteredIndicators };
            })
            // Remove goals that have no indicators left after filtering (unless it's 'All' mode)
            .filter(goal => goal.indicators.length > 0)
    })).filter(area => {
        const matchArea = selectedArea === "All" || area.title === selectedArea;
        return matchArea && area.goals.length > 0;
    });
  }, [data, selectedPic, selectedArea, statusFilter]);

  const clearFilters = () => {
      setStatusFilter("All");
      setSelectedPic("All");
      setSelectedArea("All");
  };

  const isFiltered = selectedPic !== "All" || selectedArea !== "All" || statusFilter !== "All";

  return (
    <div className="min-h-screen bg-slate-50 pb-20 font-sans">
      <Header />
      
      <main className="max-w-6xl mx-auto p-4 md:p-6 -mt-8">
        
        {/* Controls */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                 <div className="relative group">
                    <label className="text-xs text-slate-400 font-semibold uppercase mb-1 block">Filter by PIC</label>
                    <div className="relative">
                        <UserCog className="absolute left-3 top-2.5 text-slate-400" size={16} />
                        <select 
                            className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none w-full md:w-48 cursor-pointer hover:bg-white transition-colors"
                            value={selectedPic}
                            onChange={(e) => setSelectedPic(e.target.value)}
                        >
                            <option value="All">All PICs</option>
                            {PICS.map(pic => <option key={pic} value={pic}>{pic}</option>)}
                        </select>
                    </div>
                </div>

                <div className="relative">
                    <label className="text-xs text-slate-400 font-semibold uppercase mb-1 block">Strategy Area</label>
                     <div className="relative">
                        <Filter className="absolute left-3 top-2.5 text-slate-400" size={16} />
                        <select 
                            className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none w-full md:w-64 cursor-pointer hover:bg-white transition-colors"
                            value={selectedArea}
                            onChange={(e) => setSelectedArea(e.target.value)}
                        >
                            <option value="All">All Areas</option>
                            {Object.values(STRATEGY_AREAS).map(area => <option key={area} value={area}>{area}</option>)}
                        </select>
                    </div>
                </div>

                {isFiltered && (
                    <div className="flex items-end">
                        <button 
                            onClick={clearFilters}
                            className="text-sm text-red-500 hover:text-red-700 font-medium flex items-center gap-1 py-2 px-3 hover:bg-red-50 rounded-lg transition-colors"
                        >
                            <XCircle size={16} /> Clear Filters
                        </button>
                    </div>
                )}
            </div>

            <div className="flex items-center gap-2 text-xs text-green-600 font-medium bg-green-50 px-3 py-2 rounded-lg">
                <Save size={14}/> Auto-saving to local browser
            </div>
        </div>

        {/* Dashboard Stats (Interactive) */}
        <DashboardStats 
            data={data} 
            currentFilter={statusFilter}
            onSetFilter={setStatusFilter}
        />

        {statusFilter !== 'All' && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-3">
                <div className="mt-1 text-blue-500"><Search size={20}/></div>
                <div>
                    <h3 className="font-bold text-blue-900">
                        Viewing {statusFilter === 'Met' ? 'Completed' : 'At Risk'} Indicators
                    </h3>
                    <p className="text-sm text-blue-700">
                        The list below is filtered to show only {statusFilter === 'Met' ? 'goals that have been achieved' : 'goals requiring attention'}. 
                        Click the stat card again or "Clear Filters" to see everything.
                    </p>
                </div>
            </div>
        )}

        {/* Main Content Areas */}
        <div className="space-y-8">
            {filteredData.map(area => {
                const Icon = area.icon;
                return (
                    <section key={area.id} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex items-center gap-3 mb-4">
                            <div className={`p-2 rounded-lg ${area.color} shadow-sm`}>
                                <Icon size={24} />
                            </div>
                            <h2 className="text-xl font-bold text-slate-800">{area.title}</h2>
                            <div className="h-px bg-slate-200 flex-grow ml-4"></div>
                        </div>

                        <div className="grid gap-4">
                            {area.goals.map(goal => (
                                <GoalCard 
                                    key={goal.id} 
                                    goal={goal} 
                                    onUpdateIndicator={handleUpdateIndicator}
                                    forceExpand={statusFilter !== 'All'} 
                                />
                            ))}
                        </div>
                    </section>
                )
            })}
            
            {filteredData.length === 0 && (
                <div className="text-center py-20 opacity-50">
                    <Search size={48} className="mx-auto mb-4 text-slate-300"/>
                    <p className="text-xl font-medium text-slate-500">No goals found matching these filters.</p>
                    {statusFilter === 'AtRisk' && <p className="mt-2 text-green-600 font-medium">Great job! Nothing is currently at risk.</p>}
                </div>
            )}
        </div>

      </main>
    </div>
  );
}
