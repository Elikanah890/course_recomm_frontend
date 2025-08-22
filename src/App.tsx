import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, RefreshCw, Send } from 'lucide-react';
import { StudentData, ChatMessage, Recommendation } from './types';
import ChatMessageComponent from './components/ChatMessage';
import ButtonGroup from './components/ButtonGroup';
import NavigationButtons from './components/NavigationButtons';
import RecommendationCard from './components/RecommendationCard';
import { SUBJECT_COMBINATIONS, REGIONS, GRADES, FORM_FOUR_SUBJECTS, MOCK_RECOMMENDATIONS } from './constants';

type Step = 
  | 'language'
  | 'greeting'
  | 'level_choice'
  | 'form_six_subjects'
  | 'form_six_points'
  | 'form_six_region'
  | 'form_six_budget'
  | 'form_four_subjects'
  | 'form_four_region'
  | 'free_text'
  | 'submit'
  | 'results'
  | 'restart';

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('language');
  const [studentData, setStudentData] = useState<StudentData>({
    level: 'form_six',
    goal: 'bachelor',
    language: 'english'
  });
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentSubjectIndex, setCurrentSubjectIndex] = useState(0);
  const [subjectGrades, setSubjectGrades] = useState<Record<string, string>>({});
  const [textInput, setTextInput] = useState('');
  
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const isSwahili = studentData.language === 'swahili';

  const texts = {
    english: {
      welcome: "Welcome! Please choose your language.",
      greeting: "Hello 👋 I'm your Tanzania Course & Career Advisor. I can help you find bachelor and diploma programs based on your results.",
      levelChoice: "Are you a Form Six student (Bachelor) or do you want Diploma options using Form Four results?",
      formSixSubjects: "What was your subject combination in Form Six?",
      formSixPoints: "What were your total points in Form Six? (Enter number)",
      formSixRegion: "Which region do you prefer to study in?",
      formSixBudget: "What's your budget range per year in TZS? (Optional)",
      formFourSubjects: "Please select your Form Four subjects and grades:",
      formFourRegion: "Which region do you prefer to study in?",
      freeText: "Tell me about your interests, career goals, or any additional information:",
      submitting: "Finding the best programs for you...",
      results: "Here are my top recommendations for you:",
      restart: "Would you like to start a new recommendation search?",
      next: "Next",
      back: "Back",
      submit: "Get Recommendations",
      startAgain: "Start Again",
      exit: "Exit"
    },
    swahili: {
      welcome: "Karibu! Tafadhali chagua lugha yako.",
      greeting: "Hujambo 👋 Mimi ni Chatbot ya Kupendekeza Kozi Tanzania. Naweza kusaidia kupata kozi za bachelor na diploma kulingana na matokeo yako.",
      levelChoice: "Je, wewe ni mwanafunzi wa Kidato cha Sita (Bachelor) au unataka chaguo la Diploma kwa kutumia matokeo ya Kidato cha Nne?",
      formSixSubjects: "Ulikuwa na mchanganyiko gani wa masomo katika Kidato cha Sita?",
      formSixPoints: "Ulikuwa na alama ngapi jumla katika Kidato cha Sita? (Ingiza nambari)",
      formSixRegion: "Unapendelea kusoma mkoa gani?",
      formSixBudget: "Je, bajeti yako ni kiasi gani kwa mwaka kwa TZS? (Si lazima)",
      formFourSubjects: "Tafadhali chagua masomo yako ya Kidato cha Nne na alama:",
      formFourRegion: "Unapendelea kusoma mkoa gani?",
      freeText: "Niambie kuhusu mapendeleo yako, malengo ya kazi, au maelezo yoyote ya ziada:",
      submitting: "Naangalia kozi bora zaidi kwako...",
      results: "Hapa kuna mapendekezo yangu bora kwako:",
      restart: "Je, ungependa kuanza utafutaji mpya wa mapendekezo?",
      next: "Ifuatayo",
      back: "Rudi Nyuma",
      submit: "Pata Mapendekezo",
      startAgain: "Anza Tena",
      exit: "Ondoka"
    }
  };

  const addMessage = (content: string, type: 'bot' | 'user' = 'bot') => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const scrollToBottom = () => {
    setTimeout(() => {
      if (chatContainerRef.current) {
        chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
      }
    }, 100);
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, currentStep]);

  const handleLanguageSelect = (language: string) => {
    setStudentData(prev => ({ ...prev, language: language as 'english' | 'swahili' }));
    addMessage(`Language selected: ${language === 'english' ? 'English' : 'Kiswahili'}`, 'user');
    setCurrentStep('greeting');
  };

  const handleLevelChoice = (choice: string) => {
    const isFormSix = choice === 'form_six';
    setStudentData(prev => ({
      ...prev,
      level: isFormSix ? 'form_six' : 'form_four',
      goal: isFormSix ? 'bachelor' : 'diploma'
    }));
    addMessage(
      isFormSix 
        ? (isSwahili ? 'Kidato cha Sita → Bachelor' : 'Form Six → Bachelor')
        : (isSwahili ? 'Kidato cha Nne → Diploma' : 'Form Four → Diploma'), 
      'user'
    );
    setCurrentStep(isFormSix ? 'form_six_subjects' : 'form_four_subjects');
  };

  const handleSubjectCombination = (combination: string) => {
    setStudentData(prev => ({ ...prev, subjects_combination: combination }));
    addMessage(`Subject combination: ${combination}`, 'user');
    setCurrentStep('form_six_points');
  };

  const handlePointsSubmit = () => {
    if (!textInput.trim() || isNaN(Number(textInput))) return;
    
    const points = parseInt(textInput);
    setStudentData(prev => ({ ...prev, total_points: points }));
    addMessage(`Total points: ${points}`, 'user');
    setTextInput('');
    setCurrentStep('form_six_region');
  };

  const handleRegionSelect = (region: string) => {
    setStudentData(prev => ({ ...prev, preferred_region: region }));
    addMessage(`Preferred region: ${region}`, 'user');
    
    if (studentData.level === 'form_six') {
      setCurrentStep('form_six_budget');
    } else {
      setCurrentStep('free_text');
    }
  };

  const handleBudgetSubmit = () => {
    if (textInput.trim()) {
      setStudentData(prev => ({ ...prev, budget_range: textInput }));
      addMessage(`Budget range: ${textInput} TZS`, 'user');
    }
    setTextInput('');
    setCurrentStep('free_text');
  };

  const handleSubjectGrade = (subject: string, grade: string) => {
    const newGrades = { ...subjectGrades, [subject]: grade };
    setSubjectGrades(newGrades);
    
    if (currentSubjectIndex < FORM_FOUR_SUBJECTS.length - 1) {
      setCurrentSubjectIndex(prev => prev + 1);
    } else {
      setStudentData(prev => ({ ...prev, subjects_grades: newGrades }));
      addMessage(`Form Four grades recorded for ${Object.keys(newGrades).length} subjects`, 'user');
      setCurrentStep('form_four_region');
    }
  };

  const handleFreeTextSubmit = () => {
    if (textInput.trim()) {
      setStudentData(prev => ({ ...prev, free_text: textInput }));
      addMessage(`Additional information: ${textInput}`, 'user');
    }
    setTextInput('');
    setCurrentStep('submit');
  };

  const submitRecommendationRequest = async () => {
    setLoading(true);
    addMessage(texts[studentData.language].submitting);

    try {
      const response = await fetch('http://127.0.0.1:8001/recommend', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(studentData)
      });

      if (response.ok) {
        const data = await response.json();
        setRecommendations(data.recommendations || []);
      } else {
        // Fallback to mock data
        const mockRecs = MOCK_RECOMMENDATIONS[studentData.goal] || [];
        setRecommendations(mockRecs);
        addMessage("Using offline recommendations. API connection unavailable.");
      }
    } catch (error) {
      // Fallback to mock data
      const mockRecs = MOCK_RECOMMENDATIONS[studentData.goal] || [];
      setRecommendations(mockRecs);
      addMessage("Using offline recommendations. API connection unavailable.");
    } finally {
      setLoading(false);
      setCurrentStep('results');
    }
  };

  const resetChat = () => {
    setCurrentStep('language');
    setStudentData({
      level: 'form_six',
      goal: 'bachelor',
      language: 'english'
    });
    setMessages([]);
    setRecommendations([]);
    setCurrentSubjectIndex(0);
    setSubjectGrades({});
    setTextInput('');
  };

  const renderStepContent = () => {
    const t = texts[studentData.language];

    switch (currentStep) {
      case 'language':
        return (
          <div className="space-y-6">
            <div className="text-center py-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                {texts.english.welcome} / {texts.swahili.welcome}
              </h2>
              <ButtonGroup
                options={[
                  { value: 'english', label: 'English' },
                  { value: 'swahili', label: 'Kiswahili' }
                ]}
                onSelect={handleLanguageSelect}
                language="english"
                className="justify-center"
              />
            </div>
          </div>
        );

      case 'greeting':
        return (
          <div className="space-y-6">
            <p className="text-gray-800 text-lg leading-relaxed">{t.greeting}</p>
            <NavigationButtons
              onNext={() => setCurrentStep('level_choice')}
              nextLabel={t.next}
              showBack={false}
            />
          </div>
        );

      case 'level_choice':
        return (
          <div className="space-y-6">
            <p className="text-gray-800 text-lg leading-relaxed">{t.levelChoice}</p>
            <ButtonGroup
              options={[
                { 
                  value: 'form_six', 
                  label: 'Form Six → Bachelor', 
                  labelSw: 'Kidato cha Sita → Bachelor' 
                },
                { 
                  value: 'form_four', 
                  label: 'Form Four → Diploma', 
                  labelSw: 'Kidato cha Nne → Diploma' 
                }
              ]}
              onSelect={handleLevelChoice}
              language={studentData.language}
              className="justify-center"
            />
            <NavigationButtons
              onBack={() => setCurrentStep('greeting')}
              backLabel={t.back}
              showNext={false}
            />
          </div>
        );

      case 'form_six_subjects':
        return (
          <div className="space-y-6">
            <p className="text-gray-800 text-lg leading-relaxed">{t.formSixSubjects}</p>
            <ButtonGroup
              options={SUBJECT_COMBINATIONS}
              onSelect={handleSubjectCombination}
              language={studentData.language}
              className="grid grid-cols-1 md:grid-cols-2 gap-3"
            />
            <NavigationButtons
              onBack={() => setCurrentStep('level_choice')}
              backLabel={t.back}
              showNext={false}
            />
          </div>
        );

      case 'form_six_points':
        return (
          <div className="space-y-6">
            <p className="text-gray-800 text-lg leading-relaxed">{t.formSixPoints}</p>
            <div className="flex gap-3 max-w-md mx-auto">
              <input
                type="number"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                className="flex-1 px-5 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                placeholder={isSwahili ? "Ingiza alama" : "Enter points"}
                onKeyPress={(e) => e.key === 'Enter' && handlePointsSubmit()}
              />
              <button
                onClick={handlePointsSubmit}
                disabled={!textInput.trim() || isNaN(Number(textInput))}
                className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 disabled:bg-gray-300 transition-all duration-200 shadow-md"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <NavigationButtons
              onBack={() => setCurrentStep('form_six_subjects')}
              backLabel={t.back}
              showNext={false}
            />
          </div>
        );

      case 'form_six_region':
      case 'form_four_region':
        return (
          <div className="space-y-6">
            <p className="text-gray-800 text-lg leading-relaxed">{t.formSixRegion}</p>
            <ButtonGroup
              options={REGIONS}
              onSelect={handleRegionSelect}
              language={studentData.language}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"
            />
            <NavigationButtons
              onBack={() => setCurrentStep(studentData.level === 'form_six' ? 'form_six_points' : 'form_four_subjects')}
              backLabel={t.back}
              showNext={false}
            />
          </div>
        );

      case 'form_six_budget':
        return (
          <div className="space-y-6">
            <p className="text-gray-800 text-lg leading-relaxed">{t.formSixBudget}</p>
            <div className="flex gap-3 max-w-lg mx-auto">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                className="flex-1 px-5 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                placeholder="e.g., 2,000,000 - 4,000,000 TZS"
                onKeyPress={(e) => e.key === 'Enter' && handleBudgetSubmit()}
              />
              <button
                onClick={handleBudgetSubmit}
                className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-md"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <NavigationButtons
              onBack={() => setCurrentStep('form_six_region')}
              onNext={handleBudgetSubmit}
              nextLabel={isSwahili ? "Ruka" : "Skip"}
              backLabel={t.back}
            />
          </div>
        );

      case 'form_four_subjects':
        const currentSubject = FORM_FOUR_SUBJECTS[currentSubjectIndex];
        return (
          <div className="space-y-6">
            <p className="text-gray-800 text-lg leading-relaxed">
              {t.formFourSubjects} ({currentSubjectIndex + 1}/{FORM_FOUR_SUBJECTS.length})
            </p>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100">
              <h4 className="font-bold text-lg mb-4 text-gray-800">{currentSubject}</h4>
              <ButtonGroup
                options={GRADES.map(grade => ({ value: grade, label: grade }))}
                onSelect={(grade) => handleSubjectGrade(currentSubject, grade)}
                language={studentData.language}
                className="justify-center"
              />
            </div>
            <NavigationButtons
              onBack={() => {
                if (currentSubjectIndex > 0) {
                  setCurrentSubjectIndex(prev => prev - 1);
                } else {
                  setCurrentStep('level_choice');
                }
              }}
              backLabel={t.back}
              showNext={false}
            />
          </div>
        );

      case 'free_text':
        return (
          <div className="space-y-6">
            <p className="text-gray-800 text-lg leading-relaxed">{t.freeText}</p>
            <div className="flex gap-3 max-w-2xl mx-auto">
              <textarea
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                className="flex-1 px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[100px] shadow-sm resize-none"
                placeholder={isSwahili ? "Andika maelezo yako..." : "Tell us about your interests..."}
              />
              <button
                onClick={handleFreeTextSubmit}
                className="px-6 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-md self-end"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <NavigationButtons
              onBack={() => setCurrentStep(studentData.level === 'form_six' ? 'form_six_budget' : 'form_four_region')}
              onNext={handleFreeTextSubmit}
              nextLabel={isSwahili ? "Ruka" : "Skip"}
              backLabel={t.back}
            />
          </div>
        );

      case 'submit':
        return (
          <div className="space-y-6 text-center">
            <p className="text-gray-800 text-lg leading-relaxed">{isSwahili ? "Tayari kusabidia? Bonyeza chini kupata mapendekezo." : "Ready to help? Click below to get your recommendations."}</p>
            <button
              onClick={submitRecommendationRequest}
              disabled={loading}
              className="px-10 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 disabled:bg-gray-400 transition-all duration-200 font-medium flex items-center mx-auto shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 mr-3 animate-spin" />
                  {isSwahili ? "Inaangalia..." : "Processing..."}
                </>
              ) : (
                t.submit
              )}
            </button>
            <NavigationButtons
              onBack={() => setCurrentStep('free_text')}
              backLabel={t.back}
              showNext={false}
            />
          </div>
        );

      case 'results':
        return (
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-gray-800 text-center">
              {t.results}
            </h3>
            <div className="space-y-6">
              {recommendations.map((rec, index) => (
                <RecommendationCard
                  key={rec.id}
                  recommendation={rec}
                  index={index}
                  language={studentData.language}
                />
              ))}
            </div>
            <div className="text-center pt-6 border-t border-gray-200">
              <p className="text-gray-800 text-lg mb-6">{t.restart}</p>
              <div className="flex gap-4 justify-center flex-wrap">
                <button
                  onClick={resetChat}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                >
                  {t.startAgain}
                </button>
                <button
                  onClick={() => setCurrentStep('results')}
                  className="px-8 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-xl hover:from-gray-700 hover:to-gray-800 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                >
                  {t.exit}
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-yellow-50 to-blue-50 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="bg-white shadow-lg border border-gray-200 rounded-t-2xl max-w-5xl mx-auto">
        <div className="px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-green-600 to-green-700 p-3 rounded-xl shadow-md">
              <MessageCircle className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800 leading-tight">
                {isSwahili ? 'Mshauri wa Kozi na Kazi Tanzania' : 'Tanzania Course & Career Advisor'}
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                {isSwahili ? 'Chatbot ya Kupendekeza Kozi' : 'AI-powered Course Recommendation'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="max-w-5xl mx-auto">
        <div className="bg-white shadow-lg border-l border-r border-gray-200 min-h-[650px] flex flex-col">
          {/* Messages */}
          <div 
            ref={chatContainerRef}
            className="flex-1 px-8 py-6 overflow-y-auto space-y-6 max-h-[500px]"
          >
            {messages.map((message) => (
              <ChatMessageComponent key={message.id} message={message} />
            ))}
            
            {/* Current Step Content */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-8 border-l-4 border-green-500 shadow-sm mx-2">
              {renderStepContent()}
            </div>
          </div>

          {/* Footer */}
          <div className="px-8 py-5 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100 rounded-b-2xl">
            <div className="flex items-center justify-between text-sm text-gray-600 max-w-4xl mx-auto">
              <span>
                {isSwahili ? '🇹🇿 Mshauri wa Kozi Tanzania' : '🇹🇿 Tanzania Course Advisor'}
              </span>
              <span>
                {isSwahili ? 'Kipimo cha AI' : 'Powered by AI'}
              </span>
            </div>
          </div>
        </div>
        
        {/* Bottom spacing */}
        <div className="h-6"></div>
      </div>
    </div>
  );
}

export default App;