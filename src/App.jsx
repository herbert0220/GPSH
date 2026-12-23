import { useEffect, useMemo, useRef, useState } from 'react'
import './index.css'

const videoDetails = {
  'gpsh-ep01-10ft.mp4': { title: '10 呎雙翼翼展屋｜30 秒實拍導覽', label: '實拍導覽', poster: '/media/video-posters/gpsh-ep01-10ft.webp', description: '從金屬雕花外牆走進屋內，快速看完整體格局、採光與衛浴。' },
  'gpsh-construction-office.mp4': { title: '從工程現場到智慧辦公室', label: '主打影片', poster: '/media/video-posters/construction.webp', description: '從施工與展開，看到翼展屋作為智慧辦公空間的應用。' },
  'gpsh-wingspan-brand.mp4': { title: 'GPSH 翼展屋｜10 秒形象短片', label: '形象短片', poster: '/media/video-posters/brand.webp', description: '用十秒快速認識翼展屋的木紋外觀與展開型態。' },
  '10尺双翼.mp4': { title: '10 呎雙翼｜外觀與展開', label: '實景展示', poster: '/media/video-posters/wings.webp', description: '看雙翼展開後的屋體外觀。' },
  '10尺内部视频.mp4': { title: '10 呎翼展屋｜室內導覽', label: '實景展示', poster: '/media/video-posters/interior.webp', description: '走進室內，看看實際空間與動線。' },
  '10尺双翼金属雕花板.mp4': { title: '10 呎雙翼｜金屬雕花外牆', label: '細節展示', poster: '/media/video-posters/wall.webp', description: '近看翼展結構與金屬雕花外牆。' },
  'house-video.mp4': { title: '從工廠製造到現場部署', label: '施工紀錄', poster: '/media/video-posters/deployment.webp', description: '看模組化生產與現場部署的過程。' },
}
const videoOrder = Object.keys(videoDetails)
const videoFile = (src) => decodeURIComponent(src.slice(src.lastIndexOf('/') + 1))

export default function App() {

  // LINE 官方顧問連結
  const lineUrl = 'https://lin.ee/uNjqsw8'
  const mediaUploadUrl = 'https://github.com/herbert0220/GPSH/upload/main/public/media'

  /* ====================================
     1. DATA DEFINITIONS (完整產品、選配與格局資料庫)
  ====================================== */

  const products = [
    { id: '8ft', name: '8呎｜特殊款-無衛浴', desc: '適合農地資材室、展廳、新增空間與臨時辦公空間', size: '8ft', price: 200000 },
    { id: '20ft', name: '20呎｜入門款-室內約11坪', desc: '適合農地農舍、個人居住、工地宿舍與臨時辦公空間', size: '20ft', price: 350000 },
    { id: '30ft', name: '30呎｜主力款-室內約15坪', desc: '民宿與小家庭最佳配置', size: '30ft', price: 450000 }, 
    { id: '40ft', name: '40呎｜投資款-室內約21坪', desc: '三房雙衛、高報酬收租型產品', size: '40ft', price: 680000 }, 
    { id: '2f', name: '2層屋｜設計款-室內約40坪', desc: '交誼廳、廚房雙衛三房、豪華訂製產品', size: '2f', price: 1280000 },
  ]

  const features = [
    { title: '翼展式結構', desc: '專利折疊展開設計，運輸體積小，現場空間倍增。' },
    { title: '碳鋼方柱骨架', desc: '高強度結構鋼，抗風耐震。' },
    { title: '太陽能整合', desc: '整合太陽能與儲能系統。' },
    { title: '智慧能源控制', desc: 'AI 能源調配與負載管理。' },
    { title: '離網供電', desc: '無市電地區也可獨立運作。' },
    { title: '快速部署', desc: '現場快速展開組裝。' },
  ]

  const optionList = [
    { id: 'glass', name: '落地玻璃門隔音窗', price: 45000, img: '/opt-glass.png' },
    { id: 'bathroom', name: '乾濕分離浴室', price: 65000, img: '/opt-bathroom.png' },
    { id: 'wall', name: '金屬雕花外牆', price: 38000, img: '/opt-floor-heating.png' },
    { id: 'solar', name: '太陽能離網10度儲能系統', price: 350000, img: '/opt-solar.png' },
    { id: 'battery', name: '斜屋頂', price: 150000, img: '/opt-battery.png' },
    { id: 'terrace', name: '露臺', price: 80000, img: '/opt-offgrid.png' },
    { id: 'floor', name: '石墨烯保溫地板', price: 95000, img: '/opt-curtain.png' },
    { id: 'color', name: '框架選色', price: 20000, img: '/opt-terrace.png' },
  ]

  const productOptions = {
    floorPlans: {
      '8ft': [
        { id: '8-p1', name: '8呎 一房', price: 0 },
        { id: '8-p2', name: '8呎 一房一廳極簡風', price: 35000 },
      ],      
      '20ft': [
        { id: '20-p1', name: '20呎 一房一廳一衛', price: 0 },
        { id: '20-p2', name: '20呎 兩房一廳一衛極簡風', price: 35000 },
      ],
      '30ft': [
        { id: '30-p1', name: '30呎 雙房一廳一衛', price: 0 },
        { id: '30-p2', name: '30呎 三房一廳一衛', price: 55000 },
      ],
      '40ft': [
        { id: '40-p1', name: '40呎 三房雙衛豪華版', price: 0 },
        { id: '40-p2', name: '40呎 四房雙衛收租型', price: 85000 },
      ],
      '2f': [
        { id: '40-20', name: '套裝現有設計款', price: 0 },
        { id: '40-30', name: '私訂款', price: 200000 },
      ],      
    },
    entranceDoors: [
      { id: 'd1', name: '標準鋼製防盜門', price: 0, img: '/door-d1.png' },
      { id: 'd2', name: '智慧指紋防盜門', price: 15000, img: '/door-d2.png' },
      { id: 'd3', name: '斷橋鋁鋼化大門', price: 28000, img: '/door-d3.png' },
    ],
  }

  const fallbackMedia = {
    exterior: Array.from({ length: 16 }, (_, i) => `/ext-${i + 1}.png`),
    interior: Array.from({ length: 5 }, (_, i) => `/int-${i + 1}.png`),
    floor2: Array.from({ length: 6 }, (_, i) => `/floor2-${i + 1}.png`),
    videos: ['/media/videos/gpsh-ep01-10ft.mp4', '/media/videos/gpsh-construction-office.mp4', '/media/videos/gpsh-wingspan-brand.mp4', '/house-video.mp4']
  }

  /* ====================================
     2. STATE MANAGEMENT (狀態管理)
  ====================================== */

  const defaultProduct = products[0]
  const [activeProduct, setActiveProduct] = useState(defaultProduct)
  const [selectedOptions, setSelectedOptions] = useState({})
  
  const currentFloorPlans = productOptions.floorPlans[activeProduct.id] || []

  const [selectedPlan, setSelectedPlan] = useState(() => productOptions.floorPlans[defaultProduct.id]?.[0] ?? null)
  const [selectedDoor, setSelectedDoor] = useState(productOptions.entranceDoors[0])

  // 控制案例藝廊切換的分頁狀態
  const [activeTab, setActiveTab] = useState('exterior')
  const [mediaLibrary, setMediaLibrary] = useState(fallbackMedia)
  const [selectedVideo, setSelectedVideo] = useState(null)
  const videoPlayer = useRef(null)
  const showVideo = (src, event) => {
    setSelectedVideo(src)
    if (event.detail > 0 && window.matchMedia('(max-width: 1023px)').matches) {
      videoPlayer.current?.scrollIntoView({ block: 'start' })
    }
  }
  const videos = useMemo(() => {
    const rank = (src) => {
      const i = videoOrder.indexOf(videoFile(src))
      return i === -1 ? videoOrder.length : i
    }
    return [...new Set(mediaLibrary.videos)].sort((a, b) => rank(a) - rank(b)).map((src) => {
      const name = videoFile(src)
      return { src, ...(videoDetails[name] || { title: name.replace(/\.[^.]+$/, ''), label: '產品影片', poster: '/house-main.png' }) }
    })
  }, [mediaLibrary.videos])
  const activeVideo = videos.find((video) => video.src === selectedVideo) || videos[0]


  useEffect(() => {
    fetch(`/media-manifest.json?v=${Date.now()}`)
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data) => setMediaLibrary({
        exterior: data.exterior?.length ? data.exterior : fallbackMedia.exterior,
        interior: data.interior?.length ? data.interior : fallbackMedia.interior,
        floor2: data.floor2?.length ? data.floor2 : fallbackMedia.floor2,
        videos: data.videos?.length ? data.videos : fallbackMedia.videos
      }))
      .catch(() => setMediaLibrary(fallbackMedia))
  }, [])

  const galleryData = useMemo(() => ({
    exterior: mediaLibrary.exterior,
    interior: mediaLibrary.interior,
    floor2: mediaLibrary.floor2
  }), [mediaLibrary])

  // ✅ 💡 調整：燈箱狀態機改為紀錄當前放大圖片的「索引值 (Index)」，若為 null 則代表關閉
  const [lightboxIndex, setLightboxIndex] = useState(null)

  /* ====================================
     3. BUSINESS LOGIC (演算法與加總邏輯)
  ====================================== */

  const getMultiplier = () => {
    if (activeProduct?.id === '8ft') return 0.8
    if (activeProduct?.id === '30ft') return 1.5
    if (activeProduct?.id === '40ft') return 2
    if (activeProduct?.id === '2f') return 3
    return 1
  }

  const handleProductChange = (product) => {
    setActiveProduct(product)
    const plans = productOptions.floorPlans[product.id]
    if (plans?.length > 0) {
      setSelectedPlan(plans[0])
    }
  }

  const handleCheckboxChange = (id) => {
    setSelectedOptions((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  // ✅ 💡 新增：燈箱左右滑動切換相片函式
  const handlePrevImage = (e) => {
    e.stopPropagation() // 防止觸發背景關閉
    const currentList = galleryData[activeTab]
    setLightboxIndex((prevIndex) => (prevIndex === 0 ? currentList.length - 1 : prevIndex - 1))
  }

  const handleNextImage = (e) => {
    e.stopPropagation() // 防止觸發背景關閉
    const currentList = galleryData[activeTab]
    setLightboxIndex((prevIndex) => (prevIndex === currentList.length - 1 ? 0 : prevIndex + 1))
  }

  const basePrice = activeProduct?.price || 0
  const planPrice = (selectedPlan?.price || 0) * getMultiplier()
  const doorPrice = (selectedDoor?.price || 0) * getMultiplier()

  const systemPrice = optionList.reduce((sum, opt) => {
    if (selectedOptions[opt.id]) {
      return sum + opt.price * getMultiplier()
    }
    return sum
  }, 0)

  const totalPrice = basePrice + planPrice + doorPrice + systemPrice

  const handlePdfExport = () => {
    const selectedSystems = optionList
      .filter((o) => selectedOptions[o.id])
      .map((o) => `• ${o.name} (+NT$ ${(o.price * getMultiplier()).toLocaleString()})`)
      .join('\n')

    const content = `
GPSH 智慧翼展屋 專屬報價

主機：
${activeProduct.name} (NT$ ${basePrice.toLocaleString()})

格局：
${selectedPlan?.name || '標準款'} (+NT$ ${planPrice.toLocaleString()})

大門：
${selectedDoor?.name || '標準門'} (+NT$ ${doorPrice.toLocaleString()})

系統加購：
${selectedSystems || '無額外系統加購'}

----------------------------
預估總價：
NT$ ${totalPrice.toLocaleString()} 元

請截圖此畫面或連蹟下方 LINE 官方顧問取得正式報價合約。
    `
    alert(content)
  }

  /* ====================================
     4. JSX RENDERING (外觀佈局與多功能藝廊)
  ====================================== */
  return (
    <div className="apple-theme bg-black text-white min-h-screen overflow-x-hidden font-sans relative">

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-black/70 backdrop-blur-xl border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-base sm:text-2xl font-black tracking-widest">
            GPSH<span className="text-green-500 ml-2">SMART HOUSE</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="#videos" className="text-sm text-zinc-300 hover:text-white transition">影片</a>
            <a href="#gallery" className="hidden md:block text-sm text-zinc-400 hover:text-white transition">案例展示</a>
            <a href={lineUrl} target="_blank" rel="noreferrer" className="bg-green-500 text-black whitespace-nowrap px-3 sm:px-5 py-3 rounded-xl font-bold hover:scale-105 transition text-sm">LINE 顧問</a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative border-b border-zinc-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-green-950/10 via-black to-black" />
        <div className="max-w-7xl mx-auto px-6 py-24 lg:py-36 grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <div className="inline-flex items-center px-4 py-1 border border-green-500/30 rounded-full text-green-400 text-sm mb-8">
              EXPANDABLE SOLAR SMART HOUSE
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-8">
              翼展太陽能<br /><span className="text-green-500">智能屋</span>
            </h1>
            <p className="text-zinc-400 text-lg leading-relaxed max-w-xl mb-10">
              可展開式能源型智能移動住宅系統，結合翼展結構、太陽能、儲能與 AI 智慧能源管理。
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#configurator" className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition">
                開始選定配置
              </a>
              <a href="#videos" className="border border-zinc-700 px-8 py-4 rounded-2xl hover:bg-zinc-900 transition">
                看翼展屋影片
              </a>
              <a href="#rental" className="border border-green-500/60 px-8 py-4 rounded-2xl font-bold text-green-300 hover:bg-green-950/40 transition">
                20 呎租賃方案
              </a>
              <a href="#investment" className="px-4 py-4 text-zinc-400 hover:text-white transition">投資方案</a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 blur-3xl bg-green-500/10" />
            <div className="relative rounded-[32px] overflow-hidden border border-zinc-800 shadow-2xl aspect-[4/5] sm:aspect-[4/3] bg-[#06122a]">
              <img src="/gpsh-holiday-2027-hero.png" alt="GPSH 智能屋祝福：聖誕快樂，2027 新年快樂。極光下的翼展屋與聖誕樹，節慶情境示意。" className="w-full h-full object-contain" fetchPriority="high" />
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO SHOWCASE */}
      {activeVideo && (
        <section id="videos" aria-labelledby="videos-title" className="border-b border-zinc-900 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
            <div className="mb-8">
              <p className="text-xs font-bold tracking-[0.24em] text-green-400 mb-3">GPSH IN MOTION</p>
              <h2 id="videos-title" className="text-3xl sm:text-4xl font-black mb-3">翼展屋影片專區</h2>
              <p className="text-zinc-400">從工廠、展開到室內，挑一支影片看翼展屋如何落地。</p>
            </div>
            <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
              <figure ref={videoPlayer} className="scroll-mt-24 overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/40">
                <video key={activeVideo.src} src={activeVideo.src} poster={activeVideo.poster} controls playsInline preload="none" aria-label={activeVideo.title} className="block w-full aspect-video bg-zinc-950 object-contain" />
                <figcaption className="p-4 sm:p-6" aria-live="polite">
                  <p className="text-xs font-bold text-green-400 mb-2">{activeVideo.label}</p>
                  <h3 className="text-xl sm:text-2xl font-black">{activeVideo.title}</h3>
                  {activeVideo.description && <p className="text-zinc-400 mt-2">{activeVideo.description}</p>}
                </figcaption>
              </figure>
              <ul aria-label="選擇翼展屋影片" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {videos.map((video) => (
                  <li key={video.src}>
                    <button type="button" onClick={(event) => showVideo(video.src, event)} aria-pressed={video.src === activeVideo.src} className={`flex w-full h-full min-h-[76px] items-center gap-3 rounded-xl border p-2 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-400 ${video.src === activeVideo.src ? 'border-green-500/60 bg-green-500/10' : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-600'}`}>
                      <img src={video.poster} alt="" loading="lazy" className="h-14 w-24 shrink-0 rounded-lg bg-zinc-950 object-contain" />
                      <span className="min-w-0">
                        <span className="block text-xs text-green-400">{video.label}</span>
                        <span className="block break-words text-sm font-bold mt-1">{video.title}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-b border-zinc-900">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <div key={idx} className="border border-zinc-800 bg-zinc-900/20 p-8 rounded-3xl">
              <h3 className="text-xl font-bold mb-2">{feat.title}</h3>
              <p className="text-zinc-400 text-sm">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 📸 實景案例範例藝廊 */}
      <section id="gallery" className="max-w-7xl mx-auto px-6 py-20 border-b border-zinc-900 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl font-black text-white mb-2">實景案例範例藝廊</h2>
            <p className="text-zinc-500 text-sm">點選分頁瀏覽設計實景。點擊相片可全螢幕放大並支援左右滑動切換。</p>
          </div>
          {/* 分頁 Tab */}
          <div className="flex bg-zinc-900/80 p-1.5 rounded-2xl border border-zinc-800 w-fit self-start md:self-auto">
            <button 
              onClick={() => setActiveTab('exterior')}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs transition duration-200 ${activeTab === 'exterior' ? 'bg-green-500 text-black' : 'text-zinc-400 hover:text-white'}`}
            >
              外觀範例 ({galleryData.exterior.length}張)
            </button>
            <button 
              onClick={() => setActiveTab('interior')}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs transition duration-200 ${activeTab === 'interior' ? 'bg-green-500 text-black' : 'text-zinc-400 hover:text-white'}`}
            >
              室內範例 ({galleryData.interior.length}張)
            </button>
            <button 
              onClick={() => setActiveTab('floor2')}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs transition duration-200 ${activeTab === 'floor2' ? 'bg-green-500 text-black' : 'text-zinc-400 hover:text-white'}`}
            >
              2樓範例 ({galleryData.floor2.length}張)
            </button>
          </div>
        </div>

        {/* 圖片展示網格 */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-[580px] overflow-y-auto pr-2 custom-scrollbar">
          {galleryData[activeTab].map((src, index) => (
            <div 
              key={index} 
              // ✅ 點擊時傳入該照片的索引值
              onClick={() => setLightboxIndex(index)}
              className="aspect-video bg-zinc-900/60 border border-zinc-800 rounded-2xl overflow-hidden shadow-md group relative cursor-zoom-in"
            >
              <img 
                src={src} 
                alt={`${activeTab}-${index + 1}`} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition duration-300"
                onError={(e) => { e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://w3.org" width="100" height="50" viewBox="0 0 100 50"><rect width="100" height="50" fill="%2318181b"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%233f3f46" font-family="monospace" font-size="6">WAIT_FOR_UPLOAD</text></svg>'; }}
              />
              <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono text-zinc-400 opacity-0 group-hover:opacity-100 transition">
                #{String(index + 1).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* CONFIGURATOR */}
      <section id="configurator" className="max-w-7xl mx-auto px-6 py-24 border-b border-zinc-900">
        
        <div className="mb-16">
          <h2 className="text-3xl font-black mb-6 text-green-400">選擇產品尺寸</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {products.map((prod) => (
              <div
                key={prod.id}
                onClick={() => handleProductChange(prod)}
                className={`p-6 rounded-2xl border cursor-pointer transition ${
                  activeProduct.id === prod.id ? 'border-green-500 bg-green-500/5 shadow-[0_0_25px_rgba(34,197,94,0.1)]' : 'border-zinc-800 bg-zinc-900/20'
                }`}
              >
                <h3 className="text-lg font-bold mb-2">{prod.name}</h3>
                <p className="text-zinc-500 text-sm mb-6">{prod.desc}</p>
                <div className="text-green-400 font-bold">NT$ {prod.price.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* LEFT PANEL */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* FLOOR PLAN */}
            <div className="bg-zinc-900/30 border border-zinc-800 rounded-3xl p-8">
              <h3 className="text-2xl font-black mb-6 text-green-400">格局配置</h3>
              <select
                value={selectedPlan?.id}
                onChange={(e) => setSelectedPlan(currentFloorPlans.find((p) => p.id === e.target.value) || null)}
                className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-white outline-none focus:border-green-500 cursor-pointer"
              >
                {currentFloorPlans.map((plan) => (
                  <option key={plan.id} value={plan.id}>{plan.name}</option>
                ))}
              </select>
            </div>

            {/* DOORS */}
            <div className="bg-zinc-900/30 border border-zinc-800 rounded-3xl p-8">
              <h3 className="text-2xl font-black mb-6 text-green-400">大門款式</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {productOptions.entranceDoors.map((door) => (
                  <div
                    key={door.id}
                    onClick={() => setSelectedDoor(door)}
                    className={`border rounded-2xl overflow-hidden cursor-pointer transition flex flex-col justify-between ${
                      selectedDoor.id === door.id ? 'border-green-500 bg-green-500/5' : 'border-zinc-800 bg-black/30 hover:border-zinc-700'
                    }`}
                  >
                    <div className="h-40 bg-zinc-950">
                      <img src={door.img} alt={door.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                      <div className="font-bold text-sm mb-2 line-clamp-1">{door.name}</div>
                      <div className="text-green-400 text-sm font-mono">+ NT$ {(door.price * getMultiplier()).toLocaleString()}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* OPTIONS */}
            <div>
              <h3 className="text-2xl font-black mb-6 text-green-400">智慧系統加購</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {optionList.map((opt) => (
                  <label key={opt.id} className={`border rounded-2xl overflow-hidden cursor-pointer transition ${selectedOptions[opt.id] ? 'border-green-500 bg-green-500/5' : 'border-zinc-800 bg-zinc-900/20'}`}>
                    <div className="h-44 bg-zinc-950 relative">
                      {opt.img ? (
                        <img src={opt.img} alt={opt.name} className="w-full h-full object-cover opacity-80" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs text-zinc-700 font-mono tracking-wider">// MODULE_PREVIEW</div>
                      )}
                      <div className="absolute top-4 left-4">
                        <input type="checkbox" checked={!!selectedOptions[opt.id]} onChange={() => handleCheckboxChange(opt.id)} className="w-5 h-5 accent-green-500 cursor-pointer" />
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="font-bold mb-2 text-white text-sm">{opt.name}</div>
                      <div className="text-green-400 font-bold font-mono text-sm">+ NT$ {(opt.price * getMultiplier()).toLocaleString()}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT SUMMARY PANEL */}
          <div className="lg:sticky lg:top-28 h-fit border border-zinc-800 bg-zinc-900/50 p-8 rounded-3xl">
            <h3 className="text-2xl font-black mb-8">配置摘要</h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span>{activeProduct.name} 基礎型號</span>
                <span className="font-mono text-zinc-300">NT$ {basePrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>• {selectedPlan?.name || '格局標配'}</span>
                <span className="font-mono text-zinc-300">NT$ {planPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>• {selectedDoor?.name || '大門標配'}</span>
                <span className="font-mono text-zinc-300">NT$ {doorPrice.toLocaleString()}</span>
              </div>
              {optionList
                .filter((o) => selectedOptions[o.id])
                .map((o) => (
                  <div key={o.id} className="flex justify-between text-zinc-400 text-xs">
                    <span>+ {o.name}</span>
                    <span className="font-mono">NT$ {(o.price * getMultiplier()).toLocaleString()}</span>
                  </div>
                ))}
            </div>

            <div className="border-t border-zinc-800 mt-8 pt-8">
              <div className="flex justify-between items-end mb-8">
                <span className="text-zinc-400 text-sm">預估總價</span>
                <span className="text-4xl font-black text-green-500 font-mono">NT$ {totalPrice.toLocaleString()}</span>
              </div>
              <div className="space-y-4">
                <button onClick={handlePdfExport} className="w-full bg-white text-black py-4 rounded-2xl font-bold hover:bg-zinc-200 transition">
                  產生專屬報價
                </button>
                <a href={lineUrl} target="_blank" rel="noreferrer" className="block">
                  <button className="w-full border border-green-500 text-green-400 py-4 rounded-2xl font-bold hover:bg-green-500/10 transition">
                    LINE 顧問
                  </button>
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* RENTAL */}
      <section id="rental" aria-labelledby="rental-title" className="scroll-mt-24 max-w-7xl mx-auto px-6 py-16 sm:py-24 border-b border-zinc-900">
        <div className="rounded-3xl border border-green-900 bg-gradient-to-br from-green-950/50 to-zinc-950 p-6 sm:p-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="text-sm font-bold tracking-widest text-green-300 mb-3">GPSH 租賃合作</p>
              <h2 id="rental-title" className="text-3xl sm:text-5xl font-black leading-tight">20 呎智能貨櫃屋</h2>
              <p className="mt-4 text-zinc-300">租期可選 1 年、2 年或 3 年，最短 1 年。</p>
            </div>
            <div className="lg:text-right">
              <p className="text-green-300 font-black text-3xl sm:text-5xl">NT$ 15,000<span className="text-base font-medium">／月</span></p>
              <p className="mt-2 text-zinc-300">每 3 個月繳一次租金，每期 NT$ 45,000</p>
            </div>
          </div>
          <dl className="mt-8 grid gap-3 sm:grid-cols-3">
            {[1, 2, 3].map((years) => (
              <div key={years} className="rounded-2xl border border-zinc-800 bg-black/30 p-4">
                <dt className="text-sm text-zinc-300">{years} 年合約</dt>
                <dd className="mt-1 font-bold">NT$ {(years * 12 * 15000).toLocaleString('en-US')}</dd>
                <dd className="text-xs text-zinc-400">租金合計，不含押金及買回價</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-zinc-800 p-4">
              <h3 className="font-bold">押金 NT$ 100,000</h3>
            </div>
            <div className="rounded-2xl border border-green-800/70 p-4">
              <h3 className="font-bold text-green-300">租滿 3 年可選擇以 NT$ 100,000 買回</h3>
              <p className="mt-1 text-sm text-zinc-300">完成買回後，屋體所有權移轉給承租客戶。</p>
            </div>
          </div>
          <p className="mt-5 text-sm text-zinc-400">押金結算、買回及交付細節以正式合約為準。</p>
          <a href={lineUrl} target="_blank" rel="noreferrer" className="inline-flex mt-6 bg-green-500 text-black px-6 py-3 rounded-xl font-bold hover:bg-green-400 transition">
            LINE 洽詢租賃方案
          </a>
        </div>
      </section>

      {/* INVESTMENT */}
      <section id="investment" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black mb-6">ESG 綠能住宅</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">高流動性智慧住宅資產，結合民宿、能源與 ESG 綠建築概念。</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="border border-zinc-800 rounded-3xl p-8 bg-zinc-900/20">
            <h3 className="text-2xl font-bold text-green-400 mb-4">民宿投資、合法農舍方案</h3>
            <ul className="space-y-4 text-zinc-300 text-sm">
              <li>• 快速部署營運</li>
              <li>• 可合法建物申請</li>
              <li>• 可移動式資產</li>
              <li>• 鋼體結構可送簽證</li>
            </ul>
          </div>
          <div className="border border-zinc-800 rounded-3xl p-8 bg-zinc-900/20">
            <h3 className="text-2xl font-bold text-green-400 mb-4">ESG 企業宿舍使用靈活</h3>
            <ul className="space-y-4 text-zinc-300 text-sm">
              <li>• 綠能與減碳</li>
              <li>• 模組化快速建置</li>
              <li>• 可回收重複利用</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-12 text-center text-xs text-zinc-600">
        <p>© 2026 GPSH SMART HOUSE. All rights reserved.</p>
        <a href={mediaUploadUrl} target="_blank" rel="noreferrer" className="inline-block mt-4 text-zinc-700 hover:text-green-500 transition">網站內容更新</a>
      </footer>

      {/* ✅ 💡 升級：全新高質感全螢幕滑動燈箱組件 (Lightbox with Navigation) */}
      {lightboxIndex !== null && (
        <div 
          onClick={() => setLightboxIndex(null)} 
          className="fixed inset-0 bg-black/95 backdrop-blur-md z-[100] flex items-center justify-between p-4 md:p-8 animate-fadeIn select-none"
        >
          {/* 左切換箭頭鈕 */}
          <button 
            onClick={handlePrevImage}
            className="w-12 h-12 md:w-16 md:h-16 bg-zinc-900/60 hover:bg-zinc-800/80 border border-zinc-800/50 rounded-full flex items-center justify-center text-white text-2xl transition shadow-xl z-50 cursor-pointer"
          >
            ‹
          </button>

          {/* 放大後的實體大圖容器 */}
          <div className="relative max-w-5xl max-h-[82vh] rounded-2xl overflow-hidden border border-zinc-900 shadow-2xl bg-black flex items-center justify-center mx-2 flex-1">
            <img 
              src={galleryData[activeTab][lightboxIndex]} 
              alt="Gallery Large Preview" 
              className="w-full h-full object-contain max-h-[82vh] transition duration-200"
              onClick={(e) => e.stopPropagation()} 
            />
            {/* 底部相片張數小進度條 */}
            <div className="absolute bottom-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono text-zinc-400">
              {lightboxIndex + 1} / {galleryData[activeTab].length}
            </div>
          </div>

          {/* 右切換箭頭鈕 */}
          <button 
            onClick={handleNextImage}
            className="w-12 h-12 md:w-16 md:h-16 bg-zinc-900/60 hover:bg-zinc-800/80 border border-zinc-800/50 rounded-full flex items-center justify-center text-white text-2xl transition shadow-xl z-50 cursor-pointer"
          >
            ›
          </button>

          {/* 右上角獨立關閉按鈕 */}
          <button 
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 w-12 h-12 bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 rounded-full flex items-center justify-center text-white text-lg font-bold transition z-[110] shadow-md cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

    </div>
  )
}
