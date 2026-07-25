import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, Calendar, Clock, Users, CheckCircle2, 
  Sparkles, Send, RefreshCw, ChevronRight, User, BookOpen, 
  AlertCircle, ArrowRight, HelpCircle, FileText, Image as ImageIcon,
  MessageCircle, X, Sparkle, UserCheck
} from 'lucide-react';

function App() {
  const [experienceMode, setExperienceMode] = useState('current');
  
  // Interactive states for Section 1 (Progress & Personal Teacher)
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [parentMessages, setParentMessages] = useState([
    { sender: 'teacher', text: 'Hi, I am Ms. Sharma, Rohan\'s Personal Teacher. How can I help you today?', time: 'Yesterday' }
  ]);
  const [newMessage, setNewMessage] = useState('');

  // Interactive states for Section 2 (Doubt Solving)
  const [doubtText, setDoubtText] = useState('');
  const [isSubmittingDoubt, setIsSubmittingDoubt] = useState(false);
  const [queuePosition, setQueuePosition] = useState(4);
  const [isQueueActive, setIsQueueActive] = useState(false);
  const [assignedTA, setAssignedTA] = useState(null);
  const [showDoubtSuccess, setShowDoubtSuccess] = useState(false);

  // Reset states when experienceMode changes to ensure clean demo
  useEffect(() => {
    if (experienceMode === 'current') {
      setIsQueueActive(false);
      setQueuePosition(4);
      setAssignedTA(null);
      setShowDoubtSuccess(false);
    }
  }, [experienceMode]);

  // Queue simulation logic
  useEffect(() => {
    let interval;
    if (isQueueActive && queuePosition > 1) {
      interval = setInterval(() => {
        setQueuePosition((prev) => prev - 1);
      }, 4000);
    } else if (isQueueActive && queuePosition === 1) {
      interval = setTimeout(() => {
        setQueuePosition(0);
        setAssignedTA({
          name: 'TA Priya',
          role: 'Trigonometry Expert',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=60&ixlib=rb-4.0.3'
        });
      }, 4000);
    }
    return () => {
      clearInterval(interval);
      clearTimeout(interval);
    };
  }, [isQueueActive, queuePosition]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    
    setParentMessages((prev) => [
      ...prev,
      { sender: 'parent', text: newMessage, time: 'Just now' }
    ]);
    
    const replyText = experienceMode === 'proposed' 
      ? "Thank you! I see the WAVE summary flagged Trigonometric identities. Let's schedule a 10-minute focus session for Rohan tomorrow at 5 PM."
      : "Thank you for the message. I will check Rohan's progress during my next weekly review and get back to you.";

    setNewMessage('');

    setTimeout(() => {
      setParentMessages((prev) => [
        ...prev,
        { sender: 'teacher', text: replyText, time: 'Just now' }
      ]);
    }, 1500);
  };

  const handleDoubtSubmit = (e) => {
    e.preventDefault();
    if (!doubtText.trim()) return;
    setIsSubmittingDoubt(true);
    setTimeout(() => {
      setIsSubmittingDoubt(false);
      setShowDoubtSuccess(true);
      setIsQueueActive(true);
      setQueuePosition(4);
      setAssignedTA(null);
    }, 1200);
  };

  const handleResetQueue = () => {
    setQueuePosition(4);
    setIsQueueActive(true);
    setAssignedTA(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans pb-16">
      
      {/* Brand Header */}
      <header className="bg-white border-b border-slate-200 py-3 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-40 shadow-xs">
        <div className="flex items-center gap-3">
          {/* Vedantu Wordmark & Wave Logo */}
          <div className="flex items-center gap-1.5">
            <svg className="w-7 h-7 text-[#FF6B4A]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
            </svg>
            <span className="text-2xl font-black tracking-tight text-[#FF6B4A] font-sans">
              vedantu <span className="text-slate-700 font-medium text-lg">WAVE</span>
            </span>
          </div>
          <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-orange-50 text-[#FF6B4A] border border-orange-100">
            Trust Layer Prototype
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden md:block">
            <p className="text-xs text-slate-400 font-medium">Student Profile</p>
            <p className="text-sm font-bold text-slate-700">Rohan Sharma • Grade 10</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-[#FF6B4A]/10 border-2 border-[#FF6B4A]/20 flex items-center justify-center font-bold text-[#FF6B4A]">
            RS
          </div>
        </div>
      </header>

      {/* Sticky Global Toggle Bar */}
      <div className="sticky top-[57px] z-50 bg-slate-900 text-white shadow-md border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Global Experience Mode</span>
          </div>
          
          <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700 w-full sm:w-auto">
            <button
              onClick={() => setExperienceMode('current')}
              className={`flex-1 sm:flex-initial px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
                experienceMode === 'current'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <AlertCircle className="w-3.5 h-3.5" />
              CURRENT
            </button>
            <button
              onClick={() => setExperienceMode('proposed')}
              className={`flex-1 sm:flex-initial px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
                experienceMode === 'proposed'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              PROPOSED
            </button>
          </div>
        </div>
      </div>

      {/* Page Title & Context Header */}
      <div className="max-w-4xl mx-auto px-4 pt-8 w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">WAVE Trust Layer Interface</h1>
          <p className="text-slate-500 mt-2 max-w-xl mx-auto text-sm sm:text-base">
            This interactive prototype demonstrates the impact of translating WAVE's rich, backend class telemetry into parent transparency and extended student support.
          </p>
        </div>

        {/* Section 1 & Section 2 Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* SECTION 1: Progress & Personal Teacher */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-slate-500" />
                Weekly Progress — Trigonometry Unit
              </h2>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Proposal 1</span>
            </div>

            {/* Swap DOM contents depending on experienceMode */}
            {experienceMode === 'current' ? (
              /* CURRENT STATE */
              <div key="s1-current" className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 relative overflow-hidden transition-all duration-300 hover:shadow-md">
                
                {/* WAVE Tag */}
                <div className="absolute top-0 right-0 bg-slate-100 text-slate-500 text-[10px] font-bold px-3 py-1 rounded-bl-xl border-l border-b border-slate-200">
                  Powered by WAVE
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1">Assigned Support</h3>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-[#FF6B4A] font-bold">
                        MS
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">Ms. Sharma</p>
                        <p className="text-xs text-slate-500">Personal Teacher (Maths)</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center">
                    <p className="text-xs text-slate-400 italic">No weekly analytics generated yet for this period.</p>
                  </div>

                  <button 
                    onClick={() => setIsChatOpen(true)}
                    className="w-full bg-[#FF6B4A] hover:bg-[#FF6B4A]/90 text-white font-bold text-sm py-2.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Message Personal Teacher
                  </button>
                </div>
              </div>
            ) : (
              /* PROPOSED STATE */
              <div key="s1-proposed" className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 relative overflow-hidden transition-all duration-300 hover:shadow-md">
                
                {/* WAVE Tag */}
                <div className="absolute top-0 right-0 bg-[#FF6B4A]/10 text-[#FF6B4A] text-[10px] font-bold px-3 py-1 rounded-bl-xl border-l border-b border-[#FF6B4A]/20 flex items-center gap-1">
                  <Sparkle className="w-2.5 h-2.5 fill-[#FF6B4A]" />
                  Powered by WAVE Analytics
                </div>

                <div className="space-y-5">
                  <div>
                    <h3 className="text-xs font-semibold text-[#FF6B4A] uppercase tracking-wider mb-2">Automated Learning Pulse</h3>
                    
                    {/* Performance Summary Banner */}
                    <div className="bg-orange-50/50 border border-orange-100 rounded-xl p-4 space-y-3">
                      <div className="flex items-start gap-2.5">
                        <div className="p-1.5 rounded-lg bg-orange-100 text-[#FF6B4A] mt-0.5">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-400">Class Performance</p>
                          <p className="text-sm font-semibold text-slate-800 mt-0.5">
                            This week: <span className="font-bold text-slate-900">Strong on algebra basics.</span>
                          </p>
                        </div>
                      </div>

                      <div className="h-px bg-orange-100/50 my-1"></div>

                      <div className="flex items-start gap-2.5">
                        <div className="p-1.5 rounded-lg bg-rose-100 text-rose-500 mt-0.5">
                          <AlertCircle className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-400">Revision Required</p>
                          <p className="text-sm font-semibold text-slate-800 mt-0.5">
                            Flagged for revision: <span className="font-bold text-rose-600">Trigonometry identities.</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Class metrics powered by WAVE telemetry */}
                  <div className="grid grid-cols-3 gap-2 py-1">
                    <div className="bg-slate-50 rounded-xl p-2.5 text-center border border-slate-100">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Engagement</p>
                      <p className="text-base font-extrabold text-slate-800 mt-0.5">High</p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-2.5 text-center border border-slate-100">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Quiz Speed</p>
                      <p className="text-base font-extrabold text-slate-800 mt-0.5">1.2s avg</p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-2.5 text-center border border-slate-100">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Attendance</p>
                      <p className="text-base font-extrabold text-[#FF6B4A] mt-0.5">100%</p>
                    </div>
                  </div>

                  {/* Personal Teacher's Note Section */}
                  <div className="border-t border-slate-100 pt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-[10px] text-slate-600">
                        MS
                      </div>
                      <span className="text-xs font-bold text-slate-700">Ms. Sharma's Personal Note</span>
                    </div>
                    <p className="text-xs text-slate-600 bg-slate-50 rounded-xl p-3 border border-slate-100 italic">
                      "Rohan participated actively in the live algebra quiz. However, he struggled with trigonometric formulas in the second half. I have assigned a supplementary practice worksheet."
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-[10px] text-slate-400">Sent Friday, 6:00 PM</p>
                      <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> Verified Update
                      </p>
                    </div>
                  </div>

                  <button 
                    onClick={() => setIsChatOpen(true)}
                    className="w-full bg-[#FF6B4A] hover:bg-[#FF6B4A]/90 text-white font-bold text-sm py-2.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Discuss with Ms. Sharma
                  </button>
                </div>
              </div>
            )}

            {/* Annotation Container (Linked to State) */}
            <div className={`p-4 rounded-xl text-xs transition-all duration-300 ${
              experienceMode === 'current' 
                ? 'border-2 border-dashed border-rose-300 bg-rose-50/50 text-rose-800' 
                : 'border-2 border-solid border-emerald-400 bg-emerald-50/50 text-emerald-800'
            }`}>
              <div className="flex gap-2">
                <div className="mt-0.5">
                  {experienceMode === 'current' ? (
                    <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                </div>
                <div>
                  <p className="font-bold uppercase tracking-wider text-[10px] mb-1">
                    {experienceMode === 'current' ? 'Friction Point' : 'Trust Improvement'}
                  </p>
                  <p className="leading-relaxed">
                    {experienceMode === 'current' 
                      ? 'WAVE tracks 100+ engagement parameters, but none of it visibly reaches the parent'
                      : 'System-generated updates, teacher adds context — not a task the teacher has to remember to do'
                    }
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* SECTION 2: Doubt Solving */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-slate-500" />
                Get Help
              </h2>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Proposal 2</span>
            </div>

            {/* Swap DOM contents depending on experienceMode */}
            {experienceMode === 'current' ? (
              /* CURRENT STATE */
              <div key="s2-current" className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 relative overflow-hidden transition-all duration-300 opacity-90">
                
                {/* WAVE Tag */}
                <div className="absolute top-0 right-0 bg-slate-100 text-slate-500 text-[10px] font-bold px-3 py-1 rounded-bl-xl border-l border-b border-slate-200">
                  Powered by WAVE
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-base font-bold text-slate-800">Instant Doubt Solving</h3>
                    <p className="text-xs text-slate-500 mt-1">Available only during live interactive classes.</p>
                  </div>

                  {/* Greyed-out, unavailable card element */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-center flex flex-col items-center justify-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-400">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-600">Doubt Window Closed</p>
                      <p className="text-xs text-slate-400 mt-1">Next live session: Tomorrow, 4:00 PM</p>
                    </div>
                  </div>

                  <div className="bg-slate-100 text-slate-500 text-xs py-3 px-4 rounded-xl flex items-center gap-2 border border-slate-200">
                    <AlertCircle className="w-4 h-4 shrink-0 text-slate-400" />
                    <span>Outside class hours, students must wait for tomorrow's live lecture.</span>
                  </div>

                  <button 
                    disabled 
                    className="w-full bg-slate-200 text-slate-400 font-bold text-sm py-2.5 px-4 rounded-xl cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    Ask a Doubt (Disabled)
                  </button>
                </div>
              </div>
            ) : (
              /* PROPOSED STATE */
              <div key="s2-proposed" className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 relative overflow-hidden transition-all duration-300 hover:shadow-md">
                
                {/* WAVE Tag */}
                <div className="absolute top-0 right-0 bg-emerald-50 text-emerald-700 text-[10px] font-bold px-3 py-1 rounded-bl-xl border-l border-b border-emerald-100 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Active Sync
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-slate-800">Evening Doubt Window</h3>
                      <span className="bg-red-100 text-red-600 text-[9px] font-extrabold px-1.5 py-0.5 rounded-md uppercase tracking-wider flex items-center gap-0.5">
                        <span className="h-1 w-1 rounded-full bg-red-500 animate-ping"></span> Live Now
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">9:00 PM - 9:45 PM • Post-class study hours</p>
                  </div>

                  {/* Multi-TA team list */}
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2.5">
                        <img className="w-7 h-7 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=60" alt="TA Priya" />
                        <img className="w-7 h-7 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=60" alt="TA Rohit" />
                        <img className="w-7 h-7 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=60" alt="TA Amit" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-700">WAVE TA Team Online</p>
                        <p className="text-[10px] text-slate-400">Priya, Rohit, & Amit</p>
                      </div>
                    </div>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                      Class TA Pool
                    </span>
                  </div>

                  {/* Dynamic Interaction Panel */}
                  {!showDoubtSuccess ? (
                    <form onSubmit={handleDoubtSubmit} className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Enter your math doubt</label>
                        <textarea
                          rows="2"
                          value={doubtText}
                          onChange={(e) => setDoubtText(e.target.value)}
                          placeholder="E.g., I am confused with how to resolve sin^2(x) + cos^2(x) = 1 in homework question 4."
                          className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]/50 focus:border-[#FF6B4A] resize-none"
                        ></textarea>
                      </div>
                      <button 
                        type="submit"
                        disabled={isSubmittingDoubt || !doubtText.trim()}
                        className={`w-full text-white font-bold text-sm py-2.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 ${
                          doubtText.trim() ? 'bg-[#FF6B4A] hover:bg-[#FF6B4A]/90' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        {isSubmittingDoubt ? 'Uploading doubt...' : 'Submit to Doubt Solver'}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  ) : (
                    /* Queue and Solver Screen */
                    <div className="bg-orange-50/50 border border-orange-100 rounded-xl p-4 space-y-4">
                      
                      {assignedTA ? (
                        /* TA Connected State */
                        <div className="text-center py-2 space-y-3">
                          <div className="relative inline-block">
                            <img className="w-14 h-14 rounded-full border-2 border-[#FF6B4A] object-cover mx-auto" src={assignedTA.avatar} alt={assignedTA.name} />
                            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-slate-800">{assignedTA.name} Connected</h4>
                            <p className="text-xs text-slate-500">{assignedTA.role}</p>
                          </div>
                          <div className="bg-white border border-slate-100 p-2.5 rounded-lg text-left">
                            <p className="text-xs text-slate-600 font-medium">
                              "Hi Rohan, I see your doubt about trigonometric identities. Let me write out the step-by-step resolution for you on our shared board."
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              setShowDoubtSuccess(false);
                              setDoubtText('');
                            }}
                            className="text-xs font-bold text-[#FF6B4A] hover:text-[#FF6B4A]/80 transition-all flex items-center justify-center gap-1 mx-auto"
                          >
                            Ask another doubt
                          </button>
                        </div>
                      ) : (
                        /* In Queue State */
                        <div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <RefreshCw className="w-4 h-4 text-[#FF6B4A] animate-spin" />
                              <span className="text-xs font-bold text-slate-700">Connecting with TA...</span>
                            </div>
                            <span className="text-[10px] bg-orange-100 text-[#FF6B4A] font-bold px-2 py-0.5 rounded-full">
                              Waiting Room
                            </span>
                          </div>

                          <div className="my-4 text-center">
                            <p className="text-xs text-slate-400 font-medium">Your Queue Position</p>
                            <p className="text-3xl font-extrabold text-[#FF6B4A] tracking-tight mt-1">
                              #{queuePosition}
                            </p>
                            <p className="text-[10px] text-slate-500 mt-1">Estimated wait: ~{queuePosition * 2} minutes</p>
                          </div>

                          {/* Simulation Control */}
                          <div className="flex items-center justify-between border-t border-orange-100/50 pt-3">
                            <button
                              onClick={() => {
                                if (queuePosition > 1) {
                                  setQueuePosition(prev => prev - 1);
                                } else {
                                  setQueuePosition(0);
                                  setAssignedTA({
                                    name: 'TA Priya',
                                    role: 'Trigonometry Expert',
                                    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=60'
                                  });
                                }
                              }}
                              className="text-[10px] font-bold bg-[#FF6B4A]/10 text-[#FF6B4A] hover:bg-[#FF6B4A]/20 px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-1"
                            >
                              Speed Up Queue
                            </button>
                            <button
                              onClick={handleResetQueue}
                              className="text-[10px] text-slate-400 hover:text-slate-600 transition-all"
                            >
                              Reset Queue
                            </button>
                          </div>
                        </div>
                      )}

                    </div>
                  )}

                </div>
              </div>
            )}

            {/* Annotation Container (Linked to State) */}
            <div className={`p-4 rounded-xl text-xs transition-all duration-300 ${
              experienceMode === 'current' 
                ? 'border-2 border-dashed border-rose-300 bg-rose-50/50 text-rose-800' 
                : 'border-2 border-solid border-emerald-400 bg-emerald-50/50 text-emerald-800'
            }`}>
              <div className="flex gap-2">
                <div className="mt-0.5">
                  {experienceMode === 'current' ? (
                    <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                </div>
                <div>
                  <p className="font-bold uppercase tracking-wider text-[10px] mb-1">
                    {experienceMode === 'current' ? 'Friction Point' : 'Trust Improvement'}
                  </p>
                  <p className="leading-relaxed">
                    {experienceMode === 'current' 
                      ? 'Doubt-solving only exists during scheduled live sessions'
                      : 'Same TA team, extended past the classroom — for the moments students actually get stuck'
                    }
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Mock Chat Panel / Drawer for Personal Teacher Interaction */}
      {isChatOpen && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex justify-end transition-all duration-300">
          <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl relative">
            
            {/* Drawer Header */}
            <div className="bg-white border-b border-slate-200 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center font-bold text-[#FF6B4A]">
                    MS
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">Ms. Sharma</h3>
                  <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
                    Online • WAVE Support
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
              {parentMessages.map((msg, index) => (
                <div key={index} className={`flex ${msg.sender === 'parent' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm shadow-xs ${
                    msg.sender === 'parent' 
                      ? 'bg-[#FF6B4A] text-white rounded-tr-none' 
                      : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none'
                  }`}>
                    <p>{msg.text}</p>
                    <span className={`block text-[9px] mt-1 text-right ${
                      msg.sender === 'parent' ? 'text-orange-100' : 'text-slate-400'
                    }`}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200 bg-white">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-slate-50 border border-slate-200 text-sm px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]/50 focus:border-[#FF6B4A]"
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className={`p-2 rounded-xl text-white transition-all ${
                    newMessage.trim() ? 'bg-[#FF6B4A] hover:bg-[#FF6B4A]/90' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Floating Trust Banner Footer */}
      <footer className="mt-auto pt-12 text-center text-xs text-slate-400 border-t border-slate-200 max-w-4xl mx-auto px-4 w-full space-y-2">
        <p>© 2026 Vedantu WAVE Trust Layer. All Rights Reserved.</p>
        <p className="text-[10px] text-slate-300">This is a concept prototype designed to show user experience improvements for communication transparency and academic continuity.</p>
      </footer>
    </div>
  );
}

export default App;
