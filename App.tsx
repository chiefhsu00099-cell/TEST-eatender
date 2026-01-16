
import React, { useState, useRef, useEffect } from 'react';
import { ChatService } from './services/geminiService';
import { Message } from './types';
import { QUICK_QUESTIONS, ELIGIBILITY_RULES, CATEGORY_DEFINITIONS } from './constants';
import { 
  ChatBubbleLeftRightIcon, 
  InformationCircleIcon, 
  CalendarIcon, 
  PaperAirplaneIcon,
  ChevronRightIcon,
  UserIcon,
  QuestionMarkCircleIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  TagIcon,
  BeakerIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const App: React.FC = () => {
  const [hasAcknowledgeRules, setHasAcknowledgeRules] = useState(false);
  const [showCategoryGuide, setShowCategoryGuide] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: '您好！我是 2026 Eatender銀髮友善食品評選 的客服助理。\n\n許多業者在報名時會對「產品分類」感到困惑，您可以點擊左側「分類診斷器」或直接告訴我您的產品內容（例如：產品名稱與主要成分），我會協助您確認最適合的報名類別！',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatServiceRef = useRef<ChatService | null>(null);

  useEffect(() => {
    chatServiceRef.current = new ChatService();
  }, []);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async (text: string = input) => {
    if (!text.trim() || !chatServiceRef.current || isTyping) return;

    const userMessage: Message = {
      role: 'user',
      text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const modelMessage: Message = {
      role: 'model',
      text: '',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, modelMessage]);

    let fullText = '';
    const stream = chatServiceRef.current.sendMessageStream(text);
    
    for await (const chunk of stream) {
      fullText += chunk;
      setMessages(prev => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1].text = fullText;
        return newMessages;
      });
    }

    setIsTyping(false);
  };

  const startCategoryDiagnosis = () => {
    handleSend("我想進行產品分類診斷。我的產品名稱是？主要成分包含？");
  };

  if (!hasAcknowledgeRules) {
    return (
      <div className="min-h-screen bg-orange-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
          <div className="bg-orange-600 p-8 text-white text-center">
            <ShieldCheckIcon className="w-16 h-16 mx-auto mb-4" />
            <h1 className="text-2xl font-bold">2026 Eatender銀髮友善食品評選</h1>
            <p className="mt-2 text-orange-100 italic">資格預檢與防呆提醒</p>
          </div>
          
          <div className="p-8">
            <div className="flex items-start mb-6 bg-red-50 p-4 rounded-xl border border-red-100">
              <ExclamationTriangleIcon className="w-6 h-6 text-red-500 mr-3 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700 font-medium">
                在開始諮詢前，請務必先確認您的產品符合以下核心參選資格，特別注意「產品分類」以免影響評選結果：
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {ELIGIBILITY_RULES.map((rule) => (
                <div key={rule.id} className="flex p-3 rounded-xl border border-gray-100 hover:border-orange-200 hover:bg-orange-50 transition-all cursor-default">
                  <div className="text-xl mr-3 bg-white w-10 h-10 flex items-center justify-center rounded-full flex-shrink-0 shadow-sm">
                    {rule.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm">{rule.title}</h3>
                    <p className="text-[11px] text-gray-500 leading-tight">{rule.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setHasAcknowledgeRules(true)}
              className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
            >
              <CheckCircleIcon className="w-6 h-6" />
              <span>我已確認資格，開始諮詢</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen max-w-7xl mx-auto shadow-2xl bg-white lg:flex-row overflow-hidden">
      {/* Category Guide Modal */}
      {showCategoryGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4">
            <div className="bg-orange-600 p-6 flex justify-between items-center text-white">
              <div className="flex items-center space-x-2">
                <TagIcon className="w-6 h-6" />
                <h2 className="text-xl font-bold">Eatender 產品分類詳細對照表</h2>
              </div>
              <button onClick={() => setShowCategoryGuide(false)} className="hover:bg-orange-700 p-2 rounded-full transition-colors">
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[70vh]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {CATEGORY_DEFINITIONS.map(cat => (
                  <div key={cat.id} className="p-4 rounded-xl border border-orange-100 bg-orange-50/30">
                    <h3 className="font-bold text-orange-800 flex items-center mb-1">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-2"></div>
                      {cat.title}
                    </h3>
                    <p className="text-sm text-gray-700 mb-2">{cat.desc}</p>
                    <p className="text-xs text-gray-500 bg-white p-2 rounded italic">範例：{cat.examples}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100 flex items-start">
                <InformationCircleIcon className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-blue-800">
                  <strong>溫馨提醒：</strong> 若您的產品介於兩者之間（例如同時具有主食與主菜），通常以「產品主要呈現形式」與「目標食用情境」來判定。若仍有疑慮，建議直接使用對話視窗描述產品細節，讓助理為您診斷。
                </p>
              </div>
            </div>
            <div className="p-4 bg-gray-50 border-t flex justify-end">
              <button 
                onClick={() => setShowCategoryGuide(false)}
                className="px-6 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-100"
              >
                關閉
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-80 bg-orange-50 border-r border-orange-100 p-6 space-y-6">
        <div className="flex items-center space-x-2 text-orange-600">
          <ChatBubbleLeftRightIcon className="w-8 h-8" />
          <h1 className="text-xl font-bold leading-tight">Eatender<br/>評選客服助手</h1>
        </div>

        {/* Diagnostic Tool Section */}
        <div className="space-y-3">
           <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center">
            <BeakerIcon className="w-4 h-4 mr-1 text-orange-500" /> 檢核工具
          </h2>
          <button 
            onClick={startCategoryDiagnosis}
            className="w-full py-3 px-4 bg-white border-2 border-orange-400 text-orange-700 rounded-xl font-bold text-sm shadow-sm hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all flex items-center justify-center space-x-2 group"
          >
            <TagIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span>啟動分類診斷器</span>
          </button>
          <button 
            onClick={() => setShowCategoryGuide(true)}
            className="w-full py-2 px-4 bg-orange-100 text-orange-800 rounded-lg text-xs font-medium hover:bg-orange-200 transition-colors"
          >
            查看分類對照表
          </button>
        </div>

        <div className="space-y-4">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center">
            <ShieldCheckIcon className="w-4 h-4 mr-1 text-red-500" /> 防呆重點
          </h2>
          <div className="space-y-2">
            <div className="bg-red-50 p-3 rounded-lg border border-red-100">
              <p className="text-[11px] font-bold text-red-600">❌ 不得含骨頭/魚刺</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg border border-orange-200">
              <p className="text-[11px] font-bold text-orange-800">🌾 國產原料 &ge; 15%</p>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
              <p className="text-[11px] font-bold text-blue-700">📋 非登不可完成登錄</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-2">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center mb-3">
            <QuestionMarkCircleIcon className="w-4 h-4 mr-1" /> 常見提問
          </h2>
          <div className="flex flex-col space-y-1">
            {QUICK_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="text-left text-xs p-2 rounded-md hover:bg-orange-100 transition-colors text-gray-700 flex items-center group"
              >
                <ChevronRightIcon className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100" />
                {q}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col h-full relative">
        <header className="lg:hidden bg-orange-600 text-white p-4 flex items-center justify-between shadow-md z-10">
          <div className="flex items-center space-x-2">
            <ChatBubbleLeftRightIcon className="w-6 h-6" />
            <h1 className="font-bold">2026 Eatender 助手</h1>
          </div>
          <button onClick={() => setShowCategoryGuide(true)} className="p-1">
            <TagIcon className="w-6 h-6" />
          </button>
        </header>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 space-y-6 bg-gray-50/50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex max-w-[90%] lg:max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-orange-600 ml-3' : 'bg-gray-200 mr-3 shadow-sm'}`}>
                  {msg.role === 'user' ? <UserIcon className="w-5 h-5 text-white" /> : <InformationCircleIcon className="w-5 h-5 text-gray-600" />}
                </div>
                <div className={`p-4 rounded-2xl shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-orange-600 text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                }`}>
                  <p className="whitespace-pre-wrap text-sm lg:text-base leading-relaxed">
                    {msg.text || (isTyping && idx === messages.length - 1 ? '正在連線 Eatender 智庫...' : '')}
                  </p>
                  <p className={`text-[10px] mt-2 ${msg.role === 'user' ? 'text-orange-100 text-right' : 'text-gray-400'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-100">
           {/* Mobile Tools Overlay */}
           <div className="lg:hidden flex space-x-2 mb-3 overflow-x-auto no-scrollbar py-1">
             <button onClick={startCategoryDiagnosis} className="flex-shrink-0 bg-white border border-orange-400 text-orange-700 text-xs px-3 py-1.5 rounded-full flex items-center shadow-sm">
                <TagIcon className="w-3 h-3 mr-1" /> 分類診斷
             </button>
             {QUICK_QUESTIONS.slice(0, 3).map((q, idx) => (
               <button key={idx} onClick={() => handleSend(q)} className="flex-shrink-0 bg-orange-50 text-orange-700 text-xs px-3 py-1.5 rounded-full border border-orange-100 whitespace-nowrap">
                {q}
               </button>
             ))}
           </div>

          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex items-center space-x-2 bg-gray-100 p-2 rounded-2xl focus-within:ring-2 focus-within:ring-orange-500 transition-all shadow-inner"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="請描述產品或詢問報名規範..."
              className="flex-1 bg-transparent border-none focus:outline-none px-4 py-2 text-sm lg:text-base"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={isTyping || !input.trim()}
              className={`p-2.5 rounded-xl transition-all ${
                isTyping || !input.trim() 
                  ? 'bg-gray-300 cursor-not-allowed' 
                  : 'bg-orange-600 hover:bg-orange-700 text-white shadow-md active:scale-95'
              }`}
            >
              <PaperAirplaneIcon className="w-5 h-5" />
            </button>
          </form>
          <div className="flex flex-col items-center space-y-1 mt-3 lg:flex-row lg:justify-center lg:space-y-0 lg:space-x-4">
             <p className="text-[10px] text-gray-400 text-center">
              如有爭議應以「2026 Eatender銀髮友善食品評選辦法」簡章正本為準。
            </p>
            <div className="flex space-x-3">
              <button onClick={() => setHasAcknowledgeRules(false)} className="text-[10px] text-orange-600 hover:underline">重新查看資格</button>
              <button onClick={() => setShowCategoryGuide(true)} className="text-[10px] text-orange-600 hover:underline">分類對照表</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
