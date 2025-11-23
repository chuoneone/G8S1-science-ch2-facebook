import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, Home, Users, MonitorPlay, Store, Bell, MessageCircle, Menu, 
  ThumbsUp, MessageSquare, Share2, Send, X, MoreHorizontal, Image as ImageIcon,
  Smile, FlaskConical, Droplets, Wind, Flame
} from 'lucide-react';

// --- Data & Content based on the Textbook ---

const CURRENT_USER = {
  name: "國二理化學霸",
  avatar: "🎓",
};

const STORIES = [
  { id: 1, user: "固態碘", avatar: "🟣", content: "直接變氣體就是帥！不經過液態這關。 #昇華", color: "bg-purple-500" },
  { id: 2, user: "雙氧水", avatar: "💦", content: "二氧化錳來了，我要加速分解了！氧氣Get！", color: "bg-blue-400" },
  { id: 3, user: "PM2.5", avatar: "😷", content: "我比頭髮還細，別吸我進去！ #空氣汙染", color: "bg-gray-600" },
  { id: 4, user: "飽和溶液", avatar: "🧂", content: "吃不下了... 再加糖就要沉澱了。", color: "bg-yellow-500" },
  { id: 5, user: "濾紙", avatar: "🕳️", content: "顆粒大的過不去，顆粒小的請進！ #過濾法", color: "bg-white border-2 border-gray-300 text-black" },
];

const POSTS_DATA = [
  {
    id: 1,
    user: "冰塊",
    avatar: "🧊",
    time: "剛剛",
    content: "天氣太熱了，我感覺自己正在失去固定的形狀... 變成一灘水了 😭 這就是物理變化嗎？ #熔化 #吸熱 #物理變化",
    likes: 520,
    comments: [
      { user: "水蒸氣", avatar: "☁️", text: "別難過，再熱一點你就可以像我一樣自由飛翔了！(汽化)" },
      { user: "乾冰", avatar: "💨", text: "笑死，我都直接昇華的，誰在跟你慢慢熔化。" }
    ]
  },
  {
    id: 2,
    user: "鐵釘",
    avatar: "🔩",
    time: "1小時前",
    content: "慘了，在外面淋雨太久，身上長了一堆紅紅的東西。雖然我還是鐵，但已經不是原本的我了... 本質改變了啊！💔 #生鏽 #化學變化 #新物質產生",
    imageType: "chemical_change",
    likes: 88,
    comments: [
      { user: "氧氣", avatar: "⭕", text: "嘿嘿，是我幹的！我活性很大喔！" },
      { user: "氮氣", avatar: "💤", text: "樓上冷靜點，像我佔空氣78%這麼多，我都沒在亂搞，我很穩定的。" }
    ]
  },
  {
    id: 3,
    user: "實驗室助教",
    avatar: "👨‍🔬",
    time: "3小時前",
    content: "【實驗筆記：氣體的製備】\n今天要來做氧氣和二氧化碳！記得口訣：\n1. 雙氧水 + 二氧化錳(催化劑) -> 氧氣 🎆 (助燃)\n2. 大理岩 + 稀鹽酸 -> 二氧化碳 🫧 (滅火、石灰水變混濁)\n\n記得用「排水集氣法」收集喔，因為它們都難溶於水(或略溶)！",
    likes: 1205,
    comments: [
      { user: "線香", avatar: "🔥", text: "遇到氧氣我會燒得更旺！遇到二氧化碳我就掛了..." }
    ]
  },
  {
    id: 4,
    user: "糖水",
    avatar: "🥤",
    time: "5小時前",
    content: "濃度計算好難？\n重量百分濃度(%) = (溶質重 / 溶液重) × 100%\n記得溶液重 = 溶質 + 溶劑(通常是水)喔！\n\n如果太淡了(未飽和)，加熱可以讓我吃更多糖(溶解度增加)！ 😋",
    likes: 33,
    comments: []
  },
  {
    id: 5,
    user: "空氣品質監測站",
    avatar: "🏭",
    time: "8小時前",
    content: "今日 AQI 指標紫爆！🟣\n懸浮微粒 PM2.5 (直徑 < 2.5微米) 濃度過高。\n它比頭髮還細，會直接進入肺泡，大家出門記得戴口罩！😷",
    likes: 412,
    comments: []
  }
];

const CHAT_RESPONSES = {
  default: "我是自然小老師！你可以問我關於：物理/化學變化、三態變化、空氣組成、濃度計算、或實驗方法。",
  "物理變化": "物理變化是指物質的「本質不變」，只有狀態或外觀改變，且沒有產生新物質。例如：冰融化成水、糖溶於水、切開蘋果。",
  "化學變化": "化學變化是指物質的「本質改變」，產生了新物質。例如：鐵生鏽、木材燃燒、光合作用、蛋煮熟。",
  "三態": "物質三態是：固態(形狀體積固定)、液態(形狀不固定體積固定)、氣態(形狀體積都不固定)。",
  "昇華": "昇華是固體直接變成氣體的過程，跳過液態。例如：乾冰、固態碘。",
  "凝華": "凝華是氣體直接變成固體的過程。例如：霜。",
  "空氣": "乾燥空氣中含量最多的是氮氣(78%，性質穩定)，其次是氧氣(21%，助燃)，還有亞氣(0.9%)和二氧化碳等。",
  "氧氣": "氧氣可以用「雙氧水 + 二氧化錳」製造。它有助燃性，會讓線香燃燒劇烈。用排水集氣法收集。",
  "二氧化碳": "二氧化碳可以用「大理岩 + 稀鹽酸」製造。它不助燃(會讓線香熄滅)，可以讓澄清石灰水變混濁。",
  "濃度": "重量百分濃度(P%) = (溶質重 / 溶液重) * 100%。記得溶液重 = 溶質 + 溶劑喔！",
  "溶解度": "溶解度是指定溫下，100g溶劑最多能溶解多少溶質。大部分固體溫度越高溶解度越大，但氣體(如汽水)溫度越高溶解度越小(氣跑掉了)。",
  "分離": "分離混合物的方法：1. 過濾法(顆粒大小不同，如沙子和水) 2. 結晶法(沸點不同/溶解度隨溫度變化，如曬鹽) 3. 色層分析(附著力不同)。"
};

// --- Components ---

const StoryCircle = ({ story, onClick }) => (
  <div className="flex flex-col items-center space-y-1 cursor-pointer" onClick={() => onClick(story)}>
    <div className={`w-14 h-14 rounded-full p-[2px] ${story.color.includes('white') ? 'bg-gray-200' : 'bg-blue-500'}`}>
      <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-2xl border-2 border-white overflow-hidden relative">
        {story.avatar}
      </div>
    </div>
    <span className="text-xs font-medium text-gray-600 truncate w-14 text-center">{story.user}</span>
  </div>
);

const StoryViewer = ({ story, onClose }) => {
  if (!story) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className={`w-full max-w-md aspect-[9/16] ${story.color} rounded-xl p-6 relative flex flex-col justify-between text-white shadow-2xl`} onClick={e => e.stopPropagation()}>
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl">{story.avatar}</div>
          <span className="font-bold">{story.user}</span>
          <button onClick={onClose} className="ml-auto"><X /></button>
        </div>
        <div className="flex-1 flex items-center justify-center text-center text-2xl font-bold p-4 drop-shadow-md">
           {story.content}
        </div>
        <div className="text-sm text-center opacity-70">點擊任意處關閉</div>
      </div>
    </div>
  );
};

const CreatePost = () => (
  <div className="bg-white rounded-lg shadow p-4 mb-4">
    <div className="flex space-x-2 mb-4">
      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-xl">{CURRENT_USER.avatar}</div>
      <input 
        type="text" 
        placeholder={`${CURRENT_USER.name}，你在想什麼科學原理？`}
        className="bg-gray-100 hover:bg-gray-200 rounded-full px-4 py-2 w-full outline-none transition-colors"
      />
    </div>
    <hr className="mb-2"/>
    <div className="flex justify-around">
      <button className="flex items-center space-x-2 text-gray-500 hover:bg-gray-100 px-4 py-2 rounded-lg flex-1 justify-center">
        <MonitorPlay className="text-red-500 w-6 h-6" />
        <span className="font-medium text-sm hidden sm:inline">直播教學</span>
      </button>
      <button className="flex items-center space-x-2 text-gray-500 hover:bg-gray-100 px-4 py-2 rounded-lg flex-1 justify-center">
        <ImageIcon className="text-green-500 w-6 h-6" />
        <span className="font-medium text-sm hidden sm:inline">相片/影片</span>
      </button>
      <button className="flex items-center space-x-2 text-gray-500 hover:bg-gray-100 px-4 py-2 rounded-lg flex-1 justify-center">
        <Smile className="text-yellow-500 w-6 h-6" />
        <span className="font-medium text-sm hidden sm:inline">感受/活動</span>
      </button>
    </div>
  </div>
);

const Post = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes);

  const handleLike = () => {
    if (liked) {
      setLikesCount(prev => prev - 1);
    } else {
      setLikesCount(prev => prev + 1);
    }
    setLiked(!liked);
  };

  return (
    <div className="bg-white rounded-lg shadow mb-4 font-sans">
      {/* Post Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-xl border border-gray-200">
            {post.avatar}
          </div>
          <div>
            <div className="font-bold text-gray-900 hover:underline cursor-pointer">{post.user}</div>
            <div className="text-xs text-gray-500 flex items-center">
              {post.time} · 🌎
            </div>
          </div>
        </div>
        <button className="text-gray-500 hover:bg-gray-100 rounded-full p-2">
          <MoreHorizontal />
        </button>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-2 text-gray-800 whitespace-pre-line text-lg leading-snug">
        {post.content}
      </div>

      {/* Visual Placeholder for Chemical Change / Specific posts */}
      {post.imageType === "chemical_change" && (
        <div className="w-full h-64 bg-gradient-to-r from-orange-700 to-red-900 flex items-center justify-center text-white mb-2">
           <div className="text-center">
             <div className="text-6xl mb-4">🌫️ ➔ 🟧</div>
             <p className="font-bold text-xl">鐵 (Fe) + 氧 (O₂) ➔ 氧化鐵 (Fe₂O₃)</p>
             <p className="opacity-80 mt-2 text-sm">(模擬圖：生鏽過程)</p>
           </div>
        </div>
      )}

      {/* Stats */}
      <div className="px-4 py-2 flex justify-between text-gray-500 text-sm border-b border-gray-200">
        <div className="flex items-center space-x-1">
          <div className="bg-blue-500 rounded-full p-1 text-white w-5 h-5 flex items-center justify-center">
            <ThumbsUp size={12} fill="white" />
          </div>
          <span className="hover:underline cursor-pointer">{likesCount}</span>
        </div>
        <div className="space-x-3">
          <span className="hover:underline cursor-pointer">{post.comments.length} 則留言</span>
          <span className="hover:underline cursor-pointer">5 次分享</span>
        </div>
      </div>

      {/* Actions */}
      <div className="px-2 py-1 flex justify-between">
        <button 
          onClick={handleLike}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 hover:bg-gray-100 rounded-lg font-medium ${liked ? 'text-blue-600' : 'text-gray-600'}`}
        >
          <ThumbsUp className={liked ? "fill-current" : ""} />
          <span>讚</span>
        </button>
        <button className="flex-1 flex items-center justify-center space-x-2 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium">
          <MessageSquare />
          <span>留言</span>
        </button>
        <button className="flex-1 flex items-center justify-center space-x-2 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium">
          <Share2 />
          <span>分享</span>
        </button>
      </div>

      {/* Comments Section */}
      {post.comments.length > 0 && (
        <div className="px-4 py-2 space-y-2 border-t border-gray-100 bg-gray-50/50 rounded-b-lg">
          {post.comments.map((comment, idx) => (
            <div key={idx} className="flex space-x-2">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm flex-shrink-0">
                {comment.avatar}
              </div>
              <div className="bg-gray-100 rounded-2xl px-3 py-2">
                <div className="font-bold text-sm text-gray-900 cursor-pointer hover:underline">{comment.user}</div>
                <div className="text-gray-800 text-sm">{comment.text}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ChatBox = ({ onClose }) => {
  const [messages, setMessages] = useState([
    { text: "嗨！我是你的自然課小老師。你可以問我關於這章節的問題，例如「什麼是物理變化？」或「怎麼收集氧氣？」", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setMessages(prev => [...prev, { text: userMsg, sender: "user" }]);
    setInput("");

    // Simple keyword matching for "AI" response
    let botResponse = CHAT_RESPONSES["default"];
    const keywords = Object.keys(CHAT_RESPONSES);
    
    for (let key of keywords) {
      if (userMsg.includes(key) && key !== "default") {
        botResponse = CHAT_RESPONSES[key];
        break;
      }
    }

    setTimeout(() => {
      setMessages(prev => [...prev, { text: botResponse, sender: "bot" }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-0 right-4 w-80 bg-white rounded-t-lg shadow-2xl flex flex-col border border-gray-300 z-40" style={{height: "400px"}}>
      <div className="bg-blue-600 text-white p-3 rounded-t-lg flex justify-between items-center shadow-md">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-blue-600">🤖</div>
          <span className="font-bold">自然小老師</span>
        </div>
        <button onClick={onClose} className="hover:bg-blue-700 rounded p-1"><X size={18}/></button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-gray-50">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
             <div className={`max-w-[80%] rounded-lg px-3 py-2 text-sm shadow-sm ${msg.sender === 'user' ? 'bg-blue-500 text-white' : 'bg-white text-gray-800 border border-gray-200'}`}>
               {msg.text}
             </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-3 border-t border-gray-200 bg-white flex space-x-2">
        <input 
          type="text" 
          className="flex-1 bg-gray-100 rounded-full px-3 py-1 outline-none text-sm focus:ring-2 focus:ring-blue-300"
          placeholder="問問題..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button onClick={handleSend} className="text-blue-500 hover:bg-blue-50 rounded-full p-2 transition-colors">
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default function NatureBook() {
  const [activeStory, setActiveStory] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F0F2F5] text-gray-900 font-sans overflow-x-hidden">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-30 bg-white shadow-sm px-4 h-14 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-sm">N</div>
          <div className="hidden lg:flex relative bg-gray-100 rounded-full items-center px-3 py-2 w-64">
            <Search className="text-gray-500 w-5 h-5 mr-2" />
            <input type="text" placeholder="搜尋自然課本..." className="bg-transparent outline-none w-full text-sm" />
          </div>
        </div>

        <div className="hidden md:flex flex-1 justify-center space-x-12 h-full">
          <div className="border-b-4 border-blue-500 px-4 h-full flex items-center cursor-pointer text-blue-500"><Home size={28} /></div>
          <div className="border-b-4 border-transparent hover:bg-gray-100 rounded-lg px-4 h-full flex items-center cursor-pointer text-gray-500"><Users size={28} /></div>
          <div className="border-b-4 border-transparent hover:bg-gray-100 rounded-lg px-4 h-full flex items-center cursor-pointer text-gray-500"><MonitorPlay size={28} /></div>
          <div className="border-b-4 border-transparent hover:bg-gray-100 rounded-lg px-4 h-full flex items-center cursor-pointer text-gray-500"><Store size={28} /></div>
        </div>

        <div className="flex items-center justify-end space-x-2 lg:w-[300px]">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-300 hidden sm:flex"><Menu size={20}/></div>
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-300 hidden sm:flex"><MessageCircle size={20} onClick={() => setIsChatOpen(!isChatOpen)}/></div>
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-300 hidden sm:flex"><Bell size={20}/></div>
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer relative overflow-hidden">
            <span className="text-xl">{CURRENT_USER.avatar}</span>
          </div>
        </div>
      </nav>

      {/* Main Layout */}
      <div className="flex justify-center pt-4">
        
        {/* Left Sidebar - Shortcuts */}
        <div className="hidden lg:block w-[300px] fixed left-0 top-14 h-screen p-4 overflow-y-auto pb-20">
          <div className="space-y-2">
             <div className="flex items-center space-x-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer font-medium">
               <div className="w-8 h-8 text-xl flex items-center justify-center">{CURRENT_USER.avatar}</div>
               <span>{CURRENT_USER.name}</span>
             </div>
             <div className="flex items-center space-x-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer font-medium text-gray-700">
               <Users className="text-blue-500" /> <span>朋友 (元素週期表)</span>
             </div>
             <div className="flex items-center space-x-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer font-medium text-gray-700">
               <Store className="text-blue-500" /> <span>Marketplace (實驗器材)</span>
             </div>
             <div className="flex items-center space-x-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer font-medium text-gray-700">
               <MonitorPlay className="text-blue-500" /> <span>Watch (實驗影片)</span>
             </div>
          </div>
          <hr className="my-4 border-gray-300" />
          <h3 className="text-gray-500 font-semibold px-2 mb-2">你的捷徑</h3>
          <div className="space-y-2">
             <div className="flex items-center space-x-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer text-gray-700">
               <FlaskConical className="text-purple-500" /> <span>實驗 2-1 氧氣製造</span>
             </div>
             <div className="flex items-center space-x-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer text-gray-700">
               <Droplets className="text-blue-400" /> <span>實驗 2-2 混合物分離</span>
             </div>
             <div className="flex items-center space-x-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer text-gray-700">
               <Wind className="text-gray-500" /> <span>PM2.5 監測網</span>
             </div>
          </div>
        </div>

        {/* Center Feed */}
        <div className="w-full lg:w-[600px] px-2 sm:px-0 mx-auto lg:ml-[300px] lg:mr-[300px]">
          
          {/* Stories */}
          <div className="bg-white rounded-lg shadow p-4 mb-4 relative">
             <div className="flex space-x-4 overflow-x-auto pb-2 no-scrollbar">
               {/* My Story */}
               <div className="flex flex-col items-center space-y-1 cursor-pointer flex-shrink-0 relative">
                 <div className="w-14 h-14 rounded-full border-2 border-gray-100 p-[2px]">
                   <div className="w-full h-full rounded-full bg-gray-100 flex items-center justify-center text-xl overflow-hidden">
                     {CURRENT_USER.avatar}
                   </div>
                 </div>
                 <div className="absolute bottom-6 right-0 bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center border-2 border-white text-xs">+</div>
                 <span className="text-xs font-medium text-gray-600">建立限時動態</span>
               </div>

               {STORIES.map(story => (
                 <StoryCircle key={story.id} story={story} onClick={setActiveStory} />
               ))}
             </div>
          </div>

          <CreatePost />

          {/* Posts */}
          {POSTS_DATA.map(post => (
            <Post key={post.id} post={post} />
          ))}

          <div className="text-center text-gray-500 py-4 pb-10">
            沒有更多貼文了，快去複習下一章吧！ 📖
          </div>

        </div>

        {/* Right Sidebar - Contacts */}
        <div className="hidden lg:block w-[300px] fixed right-0 top-14 h-screen p-4 overflow-y-auto">
          <h3 className="text-gray-500 font-semibold mb-4">聯絡人</h3>
          <ul className="space-y-2">
            {[
              {name: "亞佛加厥", status: "online", avatar: "👨‍🏫"}, 
              {name: "拉瓦節", status: "online", avatar: "⚖️"},
              {name: "門得列夫", status: "offline", avatar: "📊"},
              {name: "道耳頓", status: "online", avatar: "👴"},
              {name: "水分子", status: "online", avatar: "💧"},
              {name: "二氧化碳", status: "online", avatar: "😶‍🌫️"},
              {name: "食鹽晶體", status: "offline", avatar: "🧂"}
            ].map((contact, i) => (
              <li key={i} className="flex items-center space-x-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer">
                <div className="relative">
                   <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">{contact.avatar}</div>
                   {contact.status === 'online' && (
                     <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>
                   )}
                </div>
                <span className="font-medium text-sm text-gray-800">{contact.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Story Overlay */}
      {activeStory && (
        <StoryViewer story={activeStory} onClose={() => setActiveStory(null)} />
      )}

      {/* Chat Box - Fixed Button Trigger if closed */}
      {!isChatOpen && (
        <button 
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-4 right-4 bg-white p-3 rounded-full shadow-lg hover:bg-gray-50 z-30 group"
        >
          <div className="bg-blue-600 rounded-full w-12 h-12 flex items-center justify-center text-white">
             <MessageCircle size={28} />
          </div>
          <span className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            問問小老師
          </span>
        </button>
      )}

      {/* Actual Chat Window */}
      {isChatOpen && <ChatBox onClose={() => setIsChatOpen(false)} />}
      
    </div>
  );
}