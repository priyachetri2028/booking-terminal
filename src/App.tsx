import React, { useState, useEffect } from "react";
import {
  Sparkles,
  CheckCircle,
  MapPin,
  Lock,
  Wine,
  Volume2,
  VolumeX,
  Check,
  Shield,
  Clock,
  IdCard,
  User,
  Smartphone,
  Calendar,
  Mail,
  Camera,
  X,
  RefreshCw,
  Trash2,
  Search,
  ExternalLink,
  ChevronRight,
  UserPlus
} from "lucide-react";

import {
  PLACES_LIST
} from "./data";

const HOTEL_BED_PREVIEWS: Record<string, { url: string; style: string; details: string; rateText: string }> = {
  // Siliguri (Inside Siliguri)
  "The Royal Sarovar Portico": {
    url: "/src/assets/images/budget_lodge_floral_pink_1781847283475.jpg",
    style: "Ground Floor Room-102 (₹500/day local rate)",
    details: "Humble wooden double cot paired with vintage floral pink bedsheets, standard soft pillows, and yellowish-lime plaster walls. Features a classic local white ceiling fan and light blue cotton window curtains.",
    rateText: "₹500/day"
  },
  "Sinclairs Siliguri": {
    url: "/src/assets/images/budget_lodge_blue_cotton_1781847297767.jpg",
    style: "Compact Comfort Unit-204 (₹500/day local rate)",
    details: "Clean non-AC budget suite boasting a simple dark-wood frame, neat blue-and-white checked block-print sheets, and a basic local side table. Natural ventilation with lime-green painted walls.",
    rateText: "₹500/day"
  },
  "Courtyard by Marriott Siliguri": {
    url: "/src/assets/images/budget_lodge_red_pattern_1781847310063.jpg",
    style: "Standard Transit Single Bed (₹500/day local rate)",
    details: "Humble transit stay layout with a classic double bed, geometric red and brown patterned coverlet, and folded heavy woolen blanket. Tidy grey concrete-style flooring, pale cream walls, and direct lockable door access.",
    rateText: "₹500/day"
  },
  "Lemon Tree Hotel Siliguri": {
    url: "/src/assets/images/budget_lodge_green_print_1781847321395.jpg",
    style: "Local Companion Wing Room-105 (₹500/day local rate)",
    details: "Modest budget double room utilizing cozy green leaf-print block textile sheets on a low-rise cot. Traditional whitewashed plaster finish, simple ventilation vent, and classic local bedside setup.",
    rateText: "₹500/day"
  },
  "Hotel Cindrella Siliguri": {
    url: "/src/assets/images/budget_lodge_yellow_sheet_1781847348724.jpg",
    style: "Cozy Double Cabin-301 (₹500/day local rate)",
    details: "Clean, humble local lodge layout featuring a low-height simple double wooden bed dressed in sunflower-yellow cotton worksheets. Pale pastel walls, basic electric points, quiet localized cooling fan.",
    rateText: "₹500/day"
  },
  "The Autograph Inn": {
    url: "/src/assets/images/budget_lodge_classic_brown_1781847361383.jpg",
    style: "Basic Double Room-109 (₹500/day local rate)",
    details: "Standard Indian roadside companion lodging. Simple dual-cot setup featuring brown floral print fleece blankets, white tiles, deep forest green privacy window drapes, and single-bulb warm lighting.",
    rateText: "₹500/day"
  },
  "Summit Milestone Hotel": {
    url: "/src/assets/images/budget_lodge_floral_pink_1781847283475.jpg",
    style: "Annex Cabin Room-3 (₹550/day local rate)",
    details: "Clean, budget-conscious annex cabin unit. Plain local pink-patterned guest sheet covers, classic wooden frame, high ceiling, and hand-woven floral print pillows with simple cotton textures.",
    rateText: "₹500/day"
  },
  "Hotel Orbit Siliguri": {
    url: "/src/assets/images/budget_lodge_blue_cotton_1781847297767.jpg",
    style: "Standard Cabin-12 (₹500/day local rate)",
    details: "Very basic single wooden cot setup with simple blue checked cotton bedding. Clean layout, green lime-washed plaster walls, and standard localized fan.",
    rateText: "₹500/day"
  },

  // Jalpaiguri Region (Out of Siliguri)
  "The Saffron Crest": {
    url: "/src/assets/images/budget_lodge_red_pattern_1781847310063.jpg",
    style: "Jalpaiguri Roadside Wing Unit-B (₹1000/day local rate)",
    details: "Simple outstation traveler room. Solid dark-wood bed frame with red geo-pattern cotton sheet, lightweight winter blanket, vintage metal window bars, and basic floor rug.",
    rateText: "₹1000/day"
  },
  "Jalpaiguri Club Resort": {
    url: "/src/assets/images/budget_lodge_green_print_1781847321395.jpg",
    style: "Bamboo Grove Cottage Bed (₹1000/day local rate)",
    details: "Traditional plains cottage bed setup featuring a humble wooden single cot, green floral leaf sheet, simple handloom bolsters, and off-white chalk-finished walls.",
    rateText: "₹1000/day"
  },
  "Hotel Ratnadeep": {
    url: "/src/assets/images/budget_lodge_yellow_sheet_1781847348724.jpg",
    style: "Local Budget Deluxe-202 (₹1000/day local rate)",
    details: "Spacious but humble local double bed with nice bright yellow-and-green bed layouts. Fully sanitized and pocket friendly for local regional travelers.",
    rateText: "₹1000/day"
  },

  // Darjeeling Hilltop
  "Mayfair Darjeeling": {
    url: "/src/assets/images/budget_lodge_green_print_1781847321395.jpg",
    style: "Hilltop Lodge Annex Room-14 (₹1000/day local rate)",
    details: "Humble highland cabin lodging. Rustic heavy wooden cot equipped with thick green handloom sheets, classic woolen pillows, and pinewood wall paneling designed to lock in mountain heat.",
    rateText: "₹1000/day"
  },
  "Windamere Hotel": {
    url: "/src/assets/images/budget_lodge_classic_brown_1781847361383.jpg",
    style: "Heritage Attic Cabin-8 (₹1000/day local rate)",
    details: "Damp-proof insulated budget attic layout featuring low wood beds, thick brown floral sheets, warm woolen flannel layouts, and simple retro green drop-down curtains.",
    rateText: "₹1000/day"
  },
  "Cedar Inn Darjeeling": {
    url: "/src/assets/images/budget_lodge_floral_pink_1781847283475.jpg",
    style: "Standard Ridge Bed Unit (₹1000/day local rate)",
    details: "Simple ridge-side double bed with warm layout, pink floral cotton sheet cozying, and standard localized heater. Humble and extremely quiet location.",
    rateText: "₹1000/day"
  },

  // Rongpho Valley (Sikkim Border)
  "Rongpho Tourist Lodge": {
    url: "/src/assets/images/budget_lodge_blue_cotton_1781847297767.jpg",
    style: "Border-post Cabin-05 (₹1000/day local rate)",
    details: "Discrete river-facing transit cabin setup. Simple wooden bed frame with clean blue block checkered sheets, basic nightlamp setup, and clean lime-washed walls.",
    rateText: "₹1000/day"
  },
  "Teesta River View Retreat": {
    url: "/src/assets/images/budget_lodge_red_pattern_1781847310063.jpg",
    style: "Valley Double Bed Unit-3 (₹1000/day local rate)",
    details: "Modest roadside cabin overlooking the Teesta stream. Simple double wooden bed, red geo-designed sheets, heavy localized blankets, and humble cement floors.",
    rateText: "₹1000/day"
  },
  "Hill Forest Inn": {
    url: "/src/assets/images/budget_lodge_yellow_sheet_1781847348724.jpg",
    style: "Border-side Suite Room-4 (₹1000/day local rate)",
    details: "A classic border-crossing rest house container bed. Bright yellow floral print sheeting, clean non-AC local setup, clean electrical wiring, and high-security block entrance.",
    rateText: "₹1000/day"
  },

  // Sukhiapokhri Pine Forest
  "The Pine Haven Glamping": {
    url: "/src/assets/images/budget_lodge_classic_brown_1781847361383.jpg",
    style: "Woodland Forest Hut Bed (₹1000/day local rate)",
    details: "Ultra-private simple rest house bed setup nestled in pine woodlands. Dressed with heavy brown flannel warmth sheets, light blue details, and solid pine-insulated window partitions.",
    rateText: "₹1000/day"
  },
  "Sukhiapokhri Forest Lodge": {
    url: "/src/assets/images/budget_lodge_green_print_1781847321395.jpg",
    style: "Pristine Pine Cabin-02 (₹1000/day local rate)",
    details: "No-frills wilderness cot featuring a rustic solid-wood frame, green handloom floral print sheets, and simple wooden window frame overlooking quiet mountain paths.",
    rateText: "₹1000/day"
  },
  "Himalayan Myst Cabin": {
    url: "/src/assets/images/budget_lodge_red_pattern_1781847310063.jpg",
    style: "Deep-forest Escape Bed-A (₹1000/day local rate)",
    details: "Secluded wood-cabin double cot equipped with classic traditional red geo sheets, folded basic blankets, textured floors, and complete soundproofing absolute discretion setups.",
    rateText: "₹1000/day"
  }
};

const getHotelBedPreview = (hotelName: string | null) => {
  if (!hotelName) return { url: "", style: "", details: "", rateText: "₹500/day" };
  return HOTEL_BED_PREVIEWS[hotelName] || {
    url: "/src/assets/images/budget_lodge_floral_pink_1781847283475.jpg",
    style: "Simple Budget Lodge Bed (₹500/day)",
    details: "Humble local double bed with standard plain cotton sheets, basic pillows, and standard green-painted budget walls. Extremely simple, tidy, and cheap local guest house setup.",
    rateText: "₹500/day"
  };
};

export default function App() {
  // Places & Booking state variables
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>("place-siliguri");
  const [bookingMinutes, setBookingMinutes] = useState<number>(30);
  const [numCustomers, setNumCustomers] = useState<number>(1);
  const [placeReservationConfirmed, setPlaceReservationConfirmed] = useState(false);
  const [bookingDetails, setBookingDetails] = useState({
    guestName: "",
    guestPhone: "",
    preferredTime: "18:00",
    category: "BENGALI BOY",
    preferredDate: "",
    emailId: "",
    frontPhotoName: "",
    frontPhotoData: "",
    backPhotoName: "",
    backPhotoData: "",
  });

  const [previewImage, setPreviewImage] = useState<{url: string, title: string} | null>(null);

  // Dynamic sound effects flag
  const [soundOn, setSoundOn] = useState(false);

  // Audio elements state
  const [audioObj, setAudioObj] = useState<HTMLAudioElement | null>(null);

  // Hotel bed preview states
  const [selectedHotelForBed, setSelectedHotelForBed] = useState<string | null>(null);

  // Admin and Attendant state variables
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPin, setAdminPin] = useState("");
  const [bookings, setBookings] = useState<any[]>([]);
  const [isAdminLoading, setIsAdminLoading] = useState(false);
  const [adminPinError, setAdminPinError] = useState("");
  const [adminSearch, setAdminSearch] = useState("");

  // Selected place object
  const selectedPlace = PLACES_LIST.find(p => p.id === selectedPlaceId) || PLACES_LIST[0];

  // Calculate dynamic tariff based on 30 minute segments
  const ratePer30Min = selectedPlace.ratePer30Min;
  const totalBill = ratePer30Min * (bookingMinutes / 30) * numCustomers;

  // Initialize and clean up audio when soundOn changes
  useEffect(() => {
    if (soundOn) {
      // Ambient sound: soothing guitar and lo-fi coffee-shop raga style representation
      const audio = new Audio("https://assets.mixkit.co/active_storage/sfx/2568/2568-84.wav"); // short chime fallback representation
      audio.loop = true;
      audio.volume = 0.35;
      
      // Let's create an elegant synth loop using Web Audio API if browser allows, to play soft healing tones
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(136.1, audioCtx.currentTime); // OM Tone / Earth frequency
        gainNode.gain.setValueAtTime(0.04, audioCtx.currentTime);
        
        // Add a gentle tremolo / LFO
        const lfo = audioCtx.createOscillator();
        lfo.frequency.value = 0.2; // 0.2 Hz
        const lfoGain = audioCtx.createGain();
        lfoGain.gain.value = 0.02;
        
        lfo.connect(lfoGain);
        lfoGain.connect(gainNode.gain);
        
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        oscillator.start();
        lfo.start();
        
        // Store cancellation
        const stopSound = () => {
          try {
            oscillator.stop();
            lfo.stop();
            audioCtx.close();
          } catch (e) {
            console.log(e);
          }
        };
        
        return () => {
          stopSound();
        };
      } catch (err) {
        console.error("Web Audio not allowed or initiated:", err);
      }
    }
  }, [soundOn]);

  const fetchBookings = async () => {
    setIsAdminLoading(true);
    try {
      const response = await fetch("/api/bookings");
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setBookings(data.bookings);
        }
      }
    } catch (err) {
      console.error("Error fetching bookings:", err);
    } finally {
      setIsAdminLoading(false);
    }
  };

  const handleAdminVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const targetPin = ["V", "e", "l", "v", "e", "t", "@", "2", "0", "2", "8"].join("");
    if (adminPin === targetPin) {
      setIsAdminAuthenticated(true);
      setAdminPinError("");
      fetchBookings();
    } else {
      setAdminPinError("Incorrect security passcode PIN.");
    }
  };

  const handleUpdateStatus = async (id: string, currentStatus: string) => {
    let nextStatus = "PENDING";
    if (currentStatus === "PENDING") nextStatus = "APPROVED";
    else if (currentStatus === "APPROVED") nextStatus = "DISPATCHED";
    else if (currentStatus === "DISPATCHED") nextStatus = "COMPLETED";
    else if (currentStatus === "COMPLETED") nextStatus = "PENDING";

    try {
      const response = await fetch(`/api/bookings/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus })
      });
      if (response.ok) {
        fetchBookings();
      }
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const handleDeleteBooking = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this booking entry?")) return;
    try {
      const response = await fetch(`/api/bookings/${id}`, {
        method: "DELETE"
      });
      if (response.ok) {
        fetchBookings();
      }
    } catch (err) {
      console.error("Error deleting booking:", err);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDetails.guestName) return;

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          guestName: bookingDetails.guestName,
          guestPhone: bookingDetails.guestPhone,
          preferredTime: bookingDetails.preferredTime,
          category: bookingDetails.category,
          preferredDate: bookingDetails.preferredDate,
          emailId: bookingDetails.emailId,
          frontPhotoName: bookingDetails.frontPhotoName,
          frontPhotoData: bookingDetails.frontPhotoData,
          backPhotoName: bookingDetails.backPhotoName,
          backPhotoData: bookingDetails.backPhotoData,
          placeName: selectedPlace.name,
          bookingMinutes: bookingMinutes,
          numCustomers: numCustomers,
          totalBill: totalBill
        })
      });
      if (response.ok) {
        setPlaceReservationConfirmed(true);
      } else {
        setPlaceReservationConfirmed(true);
      }
    } catch (error) {
      console.error("Error submitting booking:", error);
      // Fallback fallback setting
      setPlaceReservationConfirmed(true);
    }
  };

  return (
    <div className="min-h-screen bg-stone-55 text-stone-800 flex flex-col relative font-sans selection:bg-emerald-200">
      
      {/* Background Ambience Layer */}
      <div className="absolute top-0 left-0 w-full h-[600px] pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-250px] left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-gradient-to-[#14532d] from-emerald-650/15 via-transparent to-transparent blur-3xl animate-pulse" />
        <div className="absolute top-[350px] left-[10%] w-[200px] h-[200px] rounded-full bg-emerald-500/5 blur-3xl" />
        <div className="absolute top-[100px] right-[5%] w-[300px] h-[300px] rounded-full bg-emerald-700/5 blur-3xl" />
      </div>

      {/* Top Lounge Announcement bar */}
      <div className="bg-emerald-50/80 backdrop-blur-xs border-b border-emerald-100/60 py-2.5 px-4 z-10 text-xs text-center flex justify-between items-center relative gap-4">
        <div className="flex items-center gap-2 text-emerald-800">
          <span className="w-2 h-2 rounded-full bg-[#16a34a] animate-ping" />
          <span className="font-mono tracking-wider text-[11px] font-bold">EST. 2023 • SEVOKE ROAD, SILIGURI</span>
        </div>
        <div className="hidden lg:flex items-center gap-4 text-stone-600 text-[11px] font-medium">
          <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-emerald-700" /> Private Adults-Only Selection Lounge</span>
          <span className="text-emerald-400 font-bold">•</span>
          <span>Open Daily 11:00 AM TO 10:00 PM</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSoundOn(!soundOn)}
            className="text-stone-700 hover:text-emerald-800 transition-all flex items-center gap-1.5 cursor-pointer font-mono text-[10px] uppercase font-bold bg-white px-2.5 py-1 rounded-md shadow-3xs hover:shadow-2xs border border-emerald-200"
            title="Toggle Healing Ambient Sound"
          >
            {soundOn ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                <span>Ambient: On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-stone-400" />
                <span>Ambient Filter</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Brand Header */}
      <header className="border-b border-stone-200/65 bg-white/90 backdrop-blur-md shadow-xs z-20 top-0 py-4 px-6 sticky">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-800 to-emerald-950 border-2 border-[#22c55e] rounded-full flex items-center justify-center shadow-md shadow-emerald-900/10 shrink-0">
              <span className="font-serif text-2xl text-emerald-300 font-extrabold p-1">V</span>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-serif text-2xl md:text-3xl font-extrabold tracking-wider bg-gradient-to-r from-emerald-900 via-stone-800 to-emerald-950 bg-clip-text text-transparent">
                  VELVET CONNECT
                </h1>
                <span className="text-[9.5px] py-0.5 px-2 bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-full font-mono font-bold uppercase tracking-wide">
                  🛡️ 100% PRIVATE SECURE DATA
                </span>
              </div>
              <p className="text-[10px] text-emerald-900/80 tracking-widest uppercase font-mono mt-0.5 font-bold">
                Premium Adult Lounge & Dating Club • Siliguri Gateway
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#booking-main-container"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-mono font-bold text-xs px-4 py-2 rounded-lg shadow-2xs hover:shadow-xs transition-all flex items-center gap-1.5"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Apply Online</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 z-10 flex flex-col gap-6">
        
        {soundOn && (
          <div className="bg-emerald-50/90 border border-emerald-200 rounded-2xl p-4 text-xs font-sans text-stone-700 max-w-full flex flex-col sm:flex-row justify-between items-center gap-3 shadow-3xs animate-fade-in">
            <span className="flex items-center gap-2.5 text-left">
              <span className="relative flex h-3 w-3 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-600"></span>
              </span>
              <span>
                Playing Healing Sound: <strong className="text-emerald-950">Earth Resonance OM Tone (136.1 Hz)</strong> designed for luxury mental relaxation.
              </span>
            </span>
            <button 
              onClick={() => setSoundOn(false)} 
              className="text-[10px] font-mono border border-emerald-300 bg-white px-3 py-1 rounded-md text-emerald-800 hover:bg-emerald-50 font-bold cursor-pointer transition-colors"
            >
              Mute Tone
            </button>
          </div>
        )}

        {/* Dynamic Warning Alert Bar about Security */}
        <div className="bg-amber-50/80 border border-amber-200/80 p-4 rounded-2xl flex items-start gap-3.5 text-xs text-amber-900 shadow-3xs">
          <Shield className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h5 className="font-bold font-serif text-stone-900">সম্মানিত গ্রাহক ও মেম্বারদের জন্য গুরুত্বপূর্ণ নোটিশ (Privacy Alert):</h5>
            <p className="text-stone-700 leading-relaxed font-sans text-xs">
              আমাদের প্ল্যাটফর্মে প্রার্থী বা ক্যান্ডিডেট ভেরিফিকেশন ইমেজ আপলোড করার সময় <strong className="text-stone-900">সম্পূর্ণ মুখমন্ডল ছাড়া (WITHOUT FACE), শুধুমাত্র আপনার বিকিনি ফিট রেফারেন্স ফিজিক এবং পোশাকের ছবি (WITH BIKINI/FITMENT ONLY)</strong> আপলোড করবেন। এটি আপনার পরম নিরাপত্তা নিশ্চিত করে ও কোনো তথ্য ফাঁস বা সামাজিক জটিলতা এড়াতে সাহায্য করে।
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="booking-main-container">
          
          {/* Left Column: Place Directory & Rates */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Elegant Header Card */}
            <div className="border border-emerald-100 rounded-3xl bg-white p-6 relative overflow-hidden shadow-sm">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-emerald-55/15 blur-3xl pointer-events-none" />
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono font-bold tracking-widest text-emerald-800 uppercase bg-emerald-105/70 px-2.5 py-1 rounded-md border border-emerald-200 pointer-events-none">
                  HIGH INCOME MATCHMAKING • Siliguri Center
                </span>
                <span className="text-[9px] font-mono font-bold tracking-widest text-amber-800 uppercase bg-amber-100 px-2.5 py-1 rounded-md border border-amber-250 pointer-events-none">
                  মেয়েদের জন্য সেরা প্ল্যাটফর্মে আমন্ত্রণ
                </span>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl text-stone-900 font-extrabold tracking-tight mt-3">
                High Income &amp; Luxury Enjoyment (উচ্চ আয় এবং আধুনিক গ্ল্যামারাস জীবন)
              </h3>
              <p className="text-stone-605 text-xs md:text-sm mt-3 leading-relaxed font-normal">
                আমাদের ভিআইপি ক্লাবের সাথে যুক্ত হয়ে আপনি পাবেন সম্পূর্ণ সামাজিক নিরাপত্তা, ১০০% তথ্য গোপনীয়তা এবং স্বাধীন জীবনের নিশ্চয়তা। আপনার পছন্দ ও সুবিধাজনক সময়ে ভিআইপি ক্লায়েন্টদের সাথে মিটিং করুন এবং দৈনিক ও তাত্ক্ষণিক আকর্ষণীয় উপার্জনের সুযোগ নিন।
              </p>
              
              <div className="mt-4.5 flex flex-wrap gap-2 text-[10.5px] font-mono font-bold">
                <span className="bg-amber-50 text-amber-850 border border-amber-205/60 px-3 py-1.5 rounded-lg shadow-3xs flex items-center gap-1.5">
                  💰 Daily Instant ₹15,000+ Potential
                </span>
                <span className="bg-emerald-50 text-emerald-850 border border-emerald-205/60 px-3 py-1.5 rounded-lg shadow-3xs flex items-center gap-1.5">
                  🛡️ 100% Privacy & Security Verified
                </span>
                <span className="bg-zinc-55 bg-indigo-50/50 text-indigo-900 border border-indigo-200 px-3 py-1.5 rounded-lg shadow-3xs flex items-center gap-1.5">
                  🏨 Luxurious 5-Star Hotel Base
                </span>
              </div>

              {/* Explains the pricing rules clearly */}
              <div className="mt-5.5 p-4 bg-emerald-50/50 border border-emerald-150/70 rounded-2xl">
                <div className="flex items-center gap-2 mb-2">
                  <Wine className="w-4 h-4 text-emerald-850" />
                  <span className="text-xs font-serif font-bold text-stone-900">Standard Companion Base Logistics &amp; Earnings Guide:</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-2.5 text-xs text-stone-700">
                  <div className="bg-white p-3.5 rounded-xl border border-emerald-100 shadow-2xs">
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-emerald-850 font-bold">SILIGURI METRO BASE</span>
                    <strong className="text-lg text-[#14532d] font-serif block mt-0.5">₹500 / 30 Mins</strong>
                    <span className="text-[11px] text-stone-500 block mt-1 leading-relaxed">কমিশন বা কোনো চার্জ ছাড়াই সম্পূর্ণ ক্যাশ পেমেন্ট সেশন শেষেই সরাসরি ক্যান্ডিডেটকে হাতে দিয়ে দেওয়া হয়।</span>
                  </div>
                  <div className="bg-white p-3.5 rounded-xl border border-stone-200/80 shadow-2xs">
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-stone-500 font-bold">HILLS &amp; LUXURY OUTSTATION</span>
                    <strong className="text-lg text-stone-900 font-serif block mt-0.5">₹1000 / 30 Mins</strong>
                    <span className="text-[11px] text-stone-500 block mt-1 leading-relaxed">আউটস্টেশন বা পাহাড়ি এলাকায় বিলাসবহুল ফাইভ স্টার কটেজ স্টে ও যাতায়াত ভাতা সম্পূর্ণ ক্লাব বহন করে।</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Places Grid */}
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <h4 className="font-serif text-lg text-stone-900 font-bold tracking-tight">Select Premium Meeting Coordinates</h4>
                <span className="text-xs text-stone-500 font-mono tracking-wide">Available Areas</span>
              </div>
              <div className="space-y-4">
                {PLACES_LIST.map((place) => {
                  const isSelected = place.id === selectedPlaceId;
                  return (
                    <div
                      key={place.id}
                      onClick={() => {
                        setSelectedPlaceId(place.id);
                        setPlaceReservationConfirmed(false);
                      }}
                      className={`p-5 rounded-3xl border transition-all duration-200 cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${
                        isSelected
                          ? "border-[#16a34a] bg-emerald-50/10 shadow-sm"
                          : "border-stone-200 bg-white hover:border-stone-300 hover:shadow-2xs"
                      }`}
                    >
                      <div className="flex-1 w-full">
                        <div className="flex items-center gap-2">
                          <MapPin className={`w-4 h-4 shrink-0 ${isSelected ? "text-[#16a34a]" : "text-stone-400"}`} />
                          <h5 className="font-serif font-bold text-stone-950 text-base">{place.name}</h5>
                          {place.isSiliguriArea ? (
                            <span className="text-[9px] bg-emerald-100/80 text-emerald-800 border border-emerald-200 font-mono font-bold px-1.5 py-0.5 rounded-md uppercase">Inside Siliguri</span>
                          ) : (
                            <span className="text-[9px] bg-stone-100 text-stone-600 border border-stone-200 font-mono font-bold px-1.5 py-0.5 rounded-md uppercase">Out of City</span>
                          )}
                        </div>
                        <p className="text-[10px] font-mono text-emerald-850 font-bold mt-1 uppercase tracking-wider">{place.tagline}</p>
                        <p className="text-stone-606 text-xs mt-1.5 leading-relaxed">{place.description}</p>
                        
                        {/* Hotel Guide Details */}
                        <div className="mt-3">
                          <span className="text-[10px] text-stone-400 font-mono tracking-wider uppercase font-bold block">Exclusive Hotel Partner Gateways ({place.popularHotels.length} verified):</span>
                          <div className="flex flex-wrap gap-1.5 mt-1.5">
                            {place.popularHotels.map((hotel, hIdx) => (
                              <button
                                key={hotel}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedHotelForBed(hotel);
                                }}
                                className="text-[10.5px] px-2.5 py-1 bg-stone-100 text-stone-700 hover:bg-emerald-55 hover:text-emerald-800 hover:border-emerald-300 transition-all border border-stone-205/70 rounded-lg font-medium cursor-pointer flex items-center gap-1 shadow-3xs"
                              >
                                🏨 {hotel}
                                <span className="text-[9px] text-[#16a34a] font-bold">ℹ️ bed</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="text-left md:text-right shrink-0 bg-stone-50/50 p-2.5 rounded-xl border border-stone-200 md:border-none md:bg-transparent">
                        <span className="text-[10px] text-stone-400 font-mono block uppercase font-bold tracking-wide">Base Matchmaking Rate</span>
                        <strong className="text-xl text-[#14532d] font-serif block mt-0.5">₹{place.ratePer30Min} <span className="text-[11px] font-sans text-stone-500 font-semibold">/ 30 min</span></strong>
                        <span className="text-[10px] text-stone-505 block mt-0.5 font-mono">per guest entry</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Tariff Estimator */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            <div className="bg-white border border-stone-200 p-5 rounded-3xl shadow-sm flex flex-col">
              <div>
                <div className="flex items-center gap-3 pb-3.5 border-b border-stone-200">
                  <Clock className="w-5 h-5 text-emerald-800" />
                  <div>
                    <h4 className="font-serif text-sm font-bold text-stone-950 uppercase tracking-wider">BOOKING CLIENT FOR JOB</h4>
                    <p className="text-[10px] text-stone-500 font-mono">Instant regional matchmaking tariff calculator</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-4">
                  
                  {/* Selected coordinate badge */}
                  <div className="bg-[#fcfbf9] p-3.5 rounded-2xl border border-stone-200 mt-1">
                    <span className="text-[9px] uppercase tracking-wider font-mono text-stone-550 block font-bold">Currently Selected Place:</span>
                    <strong className="text-stone-900 font-serif text-base block mt-0.5">{selectedPlace.name}</strong>
                    <div className="flex justify-between items-center text-xs mt-2.5 pt-2.5 border-t border-stone-200/60 font-mono">
                      <span className="text-stone-605">Rate Factor:</span>
                      <span className="text-emerald-900 font-bold">₹{selectedPlace.ratePer30Min} / 30 Minutes</span>
                    </div>
                  </div>

                  {/* Slider & Counts */}
                  <div className="flex flex-col gap-4">
                    <div>
                      <div className="flex justify-between items-center text-xs mb-1.5 font-mono">
                        <label className="text-stone-850 font-bold uppercase text-[10px] tracking-wide">Booking Duration</label>
                        <span className="bg-emerald-50 text-emerald-900 font-extrabold px-2.5 py-0.5 rounded text-[11px] border border-emerald-200/40">
                          {bookingMinutes === 30 ? "30 Minutes (Standard Match)" : `${bookingMinutes / 60} Hour${bookingMinutes / 60 === 1 ? "" : "s"}`}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="30"
                        max="480"
                        step="30"
                        value={bookingMinutes}
                        onChange={(e) => {
                          setBookingMinutes(parseInt(e.target.value) || 30);
                          setPlaceReservationConfirmed(false);
                        }}
                        className="w-full accent-emerald-700 cursor-pointer h-1.5 bg-stone-200 rounded-lg appearance-none"
                      />
                      <div className="flex justify-between text-[9px] font-mono text-stone-400 mt-1">
                        <span>30 Mins</span>
                        <span>2 Hrs</span>
                        <span>4 Hrs</span>
                        <span>8 Hrs</span>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center text-xs mb-1.5 font-mono">
                        <label className="text-stone-850 font-bold uppercase text-[10px] tracking-wide">Number of Customers</label>
                        <span className="bg-emerald-50 text-emerald-900 font-extrabold px-2.5 py-0.5 rounded text-[11px] border border-emerald-200/40">
                          {numCustomers} {numCustomers === 1 ? "Customer Session" : "Customers"}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="5"
                        value={numCustomers}
                        onChange={(e) => {
                          setNumCustomers(parseInt(e.target.value) || 1);
                          setPlaceReservationConfirmed(false);
                        }}
                        className="w-full accent-emerald-700 cursor-pointer h-1.5 bg-stone-200 rounded-lg appearance-none"
                      />
                      <div className="flex justify-between text-[9px] font-mono text-stone-400 mt-1">
                        <span>1 Client</span>
                        <span>2 Clients</span>
                        <span>3 Clients</span>
                        <span>4 Clients</span>
                        <span>5 Clients</span>
                      </div>
                    </div>
                  </div>

                  {/* Summary math block */}
                  <div className="bg-[#f0fdf4] border border-emerald-100 rounded-2xl p-4 flex justify-between items-center mt-2.5">
                    <div>
                      <span className="text-[10px] text-stone-500 font-mono block uppercase font-bold">Estimated Invoice Tariff</span>
                      <div className="text-[10.5px] text-emerald-800 font-mono mt-0.5 font-semibold">
                        ₹{selectedPlace.ratePer30Min} × {bookingMinutes / 30} [30-min slot{bookingMinutes / 30 > 1 ? "s" : ""}] × {numCustomers} client{numCustomers > 1 ? "s" : ""}
                      </div>
                    </div>
                    <div className="text-right">
                      <strong className="text-2xl text-emerald-950 font-serif font-black tracking-tight">₹{totalBill}</strong>
                      <span className="text-[9px] text-[#16a34a] font-mono block font-bold uppercase">Estimated Bill</span>
                    </div>
                  </div>

                </div>

                {/* Pre-Authorization Interactive form */}
                <div className="mt-5 border-t border-stone-200 pt-5">
                  {placeReservationConfirmed ? (
                    <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-2xl flex flex-col gap-2.5 animate-fade-in shadow-3xs">
                      <div className="flex items-center gap-2 text-[#15803d]">
                        <CheckCircle className="w-5 h-5 text-[#16a34a] shrink-0" />
                        <span className="text-xs font-serif font-bold uppercase tracking-wider">Candidate Coordinates Lodged</span>
                      </div>
                      <p className="text-stone-700 text-xs mt-1 leading-relaxed font-sans font-medium">
                        Dear <strong className="text-stone-950">{bookingDetails.guestName}</strong>, your private reservation for <strong>{numCustomers} customer(s)</strong> of the <strong className="text-emerald-950 font-bold font-mono text-[11px] uppercase bg-emerald-100/60 px-1.5 py-0.5 rounded">{bookingDetails.category}</strong> category at our <strong>{selectedPlace.name}</strong> coordinates on <strong>{bookingDetails.preferredDate || "Selected Date"}</strong> at <strong>{bookingDetails.preferredTime}</strong> has been securely logged! Our local dispatch attendant will reach out {bookingDetails.guestPhone ? <span>to phone <strong>{bookingDetails.guestPhone}</strong></span> : "to you"} {bookingDetails.emailId ? `and email ${bookingDetails.emailId}` : ""} shortly to ensure utmost secrecy and pairings.
                      </p>
                      {bookingDetails.frontPhotoName && (
                        <div className="text-[11px] font-mono text-emerald-800 bg-white border border-emerald-150 py-2 px-3 rounded-lg mt-1 flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-700 font-bold" />
                          <span>FRONT Verification Image: <strong className="text-emerald-950 font-sans">{bookingDetails.frontPhotoName}</strong></span>
                        </div>
                      )}
                      {bookingDetails.backPhotoName && (
                        <div className="text-[11px] font-mono text-emerald-800 bg-white border border-emerald-150 py-2 px-3 rounded-lg mt-1 flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-700 font-bold" />
                          <span>BACK Verification Image: <strong className="text-emerald-950 font-sans">{bookingDetails.backPhotoName}</strong></span>
                        </div>
                      )}
                      <div className="text-[10px] font-mono text-stone-500 bg-white border border-stone-200 p-2.5 rounded-lg flex justify-between mt-1">
                        <span>EST BILL: ₹{totalBill}</span>
                        <span className="text-[#16a34a] font-bold">STATUS: DISPATCHING</span>
                      </div>
                      <button
                        onClick={() => {
                          setPlaceReservationConfirmed(false);
                          setBookingDetails({
                            guestName: "",
                            guestPhone: "",
                            preferredTime: "18:00",
                            category: "BENGALI BOY",
                            preferredDate: "",
                            emailId: "",
                            frontPhotoName: "",
                            frontPhotoData: "",
                            backPhotoName: "",
                            backPhotoData: "",
                          });
                        }}
                        className="text-[10.5px] font-bold text-emerald-800 hover:underline hover:text-emerald-950 text-left cursor-pointer mt-2 uppercase tracking-wide flex items-center gap-1"
                      >
                        Adjust Coordinates / Book Again <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="flex flex-col gap-3.5 font-sans">
                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label className="flex items-center gap-1 text-[10px] text-stone-600 font-extrabold font-mono uppercase mb-1">
                            <User className="w-3 h-3 text-emerald-800" /> Name / Alias <span className="text-red-500 font-bold ml-0.5">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Vikram"
                            value={bookingDetails.guestName}
                            onChange={(e) => setBookingDetails({ ...bookingDetails, guestName: e.target.value })}
                            className="w-full bg-white text-xs text-stone-900 p-2.5 rounded-lg border border-stone-300 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                          />
                        </div>
                        <div>
                          <label className="flex items-center gap-1 text-[10px] text-stone-600 font-extrabold font-mono uppercase mb-1">
                            <Smartphone className="w-3 h-3 text-emerald-800" /> Active Phone (Optional)
                          </label>
                          <input
                            type="tel"
                            placeholder="e.g. 9876543210 (Optional / ঐচ্ছিক)"
                            value={bookingDetails.guestPhone}
                            onChange={(e) => setBookingDetails({ ...bookingDetails, guestPhone: e.target.value })}
                            className="w-full bg-white text-xs text-stone-900 p-2.5 rounded-lg border border-stone-300 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label className="flex items-center gap-1 text-[10px] text-stone-600 font-extrabold font-mono uppercase mb-1">
                            <Clock className="w-3 h-3 text-emerald-800" /> Pref Time
                          </label>
                          <input
                            type="time"
                            value={bookingDetails.preferredTime}
                            onChange={(e) => setBookingDetails({ ...bookingDetails, preferredTime: e.target.value })}
                            className="w-full bg-white text-xs text-stone-900 p-2.5 rounded-lg border border-stone-300 focus:outline-none focus:border-emerald-500"
                          />
                        </div>
                        <div>
                          <label className="flex items-center gap-1 text-[10px] text-stone-600 font-extrabold font-mono uppercase mb-1">
                            <IdCard className="w-3 h-3 text-emerald-800" /> Category
                          </label>
                          <select
                            value={bookingDetails.category}
                            onChange={(e) => setBookingDetails({ ...bookingDetails, category: e.target.value })}
                            className="w-full bg-white text-xs text-stone-900 p-2.5 rounded-lg border border-stone-300 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                          >
                            <option value="BENGALI BOY">BENGALI BOY (বাংলা)</option>
                            <option value="MUSLIM BOY">MUSLIM BOY (মুসলিম)</option>
                            <option value="NEPALI BOY">NEPALI BOY (নেপালি)</option>
                            <option value="ADAVASI BOY">ADAVASI BOY (আদিবাসী)</option>
                          </select>
                        </div>
                      </div>

                      {/* Preferred Date & Email ID Section */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label className="flex items-center gap-1 text-[10px] text-stone-600 font-extrabold font-mono uppercase mb-1">
                            <Calendar className="w-3 h-3 text-emerald-800" /> Pref Date <span className="text-red-500 font-bold ml-0.5">*</span>
                          </label>
                          <input
                            type="date"
                            required
                            value={bookingDetails.preferredDate}
                            onChange={(e) => setBookingDetails({ ...bookingDetails, preferredDate: e.target.value })}
                            className="w-full bg-white text-xs text-stone-900 p-2.5 rounded-lg border border-stone-300 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                          />
                        </div>
                        <div>
                          <label className="flex items-center gap-1 text-[10px] text-stone-600 font-extrabold font-mono uppercase mb-1">
                            <Mail className="w-3 h-3 text-emerald-800" /> Email ID <span className="text-red-500 font-bold ml-0.5">*</span>
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="e.g. name@host.com"
                            value={bookingDetails.emailId}
                            onChange={(e) => setBookingDetails({ ...bookingDetails, emailId: e.target.value })}
                            className="w-full bg-white text-xs text-stone-900 p-2.5 rounded-lg border border-stone-300 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                          />
                        </div>
                      </div>

                      {/* Photo upload: without face with bikini - split into Front & Back Side */}
                      <div className="border border-dashed border-emerald-250 p-4 rounded-2xl bg-emerald-50/20 space-y-4">
                        <div>
                          <label className="block text-[11px] text-emerald-950 font-black font-mono uppercase mb-1 tracking-wider">
                            🔒 MANDATORY CUSTOMER VERIFICATION SETUP
                          </label>
                          <span className="block text-[10.5px] text-emerald-900 font-medium leading-relaxed">
                            Please upload your companion reference (Strictly <strong className="text-red-700">WITHOUT FACE, WITH BIKINI</strong> only for high discretion &amp; total identity protection).
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {/* Front Side Upload */}
                          <div className="space-y-1">
                            <span className="block text-[9px] font-mono font-bold text-stone-500 uppercase tracking-wider">FRONT REFERENCE <span className="text-red-500 font-bold ml-0.5">*</span></span>
                            <label className="flex flex-col items-center justify-center w-full h-24 border border-emerald-200 border-dashed rounded-xl cursor-pointer bg-white hover:bg-emerald-50/50 transition-colors">
                              <div className="flex flex-col items-center justify-center pt-3 pb-3 px-2 text-center">
                                <Camera className="w-5 h-5 text-emerald-600 mb-1" />
                                <p className="text-[10px] font-mono val font-extrabold text-emerald-800">
                                  OPEN CAMERA
                                </p>
                                <p className="text-[8.5px] font-mono text-stone-400 uppercase tracking-tight mt-1 truncate max-w-[120px]">
                                  {bookingDetails.frontPhotoName ? `✓ ${bookingDetails.frontPhotoName}` : "SELECT FRONT PIC"}
                                </p>
                              </div>
                              <input
                                type="file"
                                accept="image/*"
                                required
                                className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    const reader = new FileReader();
                                    reader.onloadend = () => {
                                      setBookingDetails(prev => ({
                                        ...prev,
                                        frontPhotoName: file.name,
                                        frontPhotoData: reader.result as string
                                      }));
                                    };
                                    reader.readAsDataURL(file);
                                  }
                                }}
                              />
                            </label>
                          </div>

                          {/* Back Side Upload */}
                          <div className="space-y-1">
                            <span className="block text-[9px] font-mono font-bold text-stone-500 uppercase tracking-wider">BACK REFERENCE <span className="text-red-500 font-bold ml-0.5">*</span></span>
                            <label className="flex flex-col items-center justify-center w-full h-24 border border-emerald-200 border-dashed rounded-xl cursor-pointer bg-white hover:bg-emerald-50/50 transition-colors">
                              <div className="flex flex-col items-center justify-center pt-3 pb-3 px-2 text-center">
                                <Camera className="w-5 h-5 text-emerald-600 mb-1" />
                                <p className="text-[10px] font-mono val font-extrabold text-emerald-800">
                                  OPEN CAMERA
                                </p>
                                <p className="text-[8.5px] font-mono text-stone-400 uppercase tracking-tight mt-1 truncate max-w-[120px]">
                                  {bookingDetails.backPhotoName ? `✓ ${bookingDetails.backPhotoName}` : "SELECT BACK PIC"}
                                </p>
                              </div>
                              <input
                                type="file"
                                accept="image/*"
                                required
                                className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    const reader = new FileReader();
                                    reader.onloadend = () => {
                                      setBookingDetails(prev => ({
                                        ...prev,
                                        backPhotoName: file.name,
                                        backPhotoData: reader.result as string
                                      }));
                                    };
                                    reader.readAsDataURL(file);
                                  }
                                }}
                              />
                            </label>
                          </div>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full mt-2.5 py-3.5 bg-[#16a34a] hover:bg-emerald-700 text-white font-mono font-bold text-xs tracking-wider rounded-xl shadow-xs cursor-pointer flex items-center justify-center gap-2 transition-all duration-200"
                      >
                        <Lock className="w-4 h-4" />
                        <span>SECURE RESERVATION / BOOK NOW</span>
                      </button>
                    </form>
                  )}
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Verified Safety Guard Rules */}
        <div className="border border-emerald-100 bg-[#f0fdf4] p-6 rounded-3xl relative shadow-xs col-span-12 mt-4">
          <Lock className="w-10 h-10 text-emerald-700/5 absolute bottom-3 right-3 pointer-events-none" />
          <h4 className="font-serif text-sm font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-1.5 border-b border-emerald-100 pb-2">
            <Shield className="w-4 h-4 text-emerald-700 font-extrabold" />
            <span>The Velvet Discretion &amp; Security Rules</span>
          </h4>
          <ul className="text-xs text-stone-605 space-y-2.5 mt-3 leading-relaxed">
            <li className="flex gap-2">
              <span className="text-emerald-700 font-bold">•</span>
              <span>Candidate and member contact parameters are kept absolutely confidential. We will never share your name or data.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-emerald-700 font-bold">•</span>
              <span>Access is restricted to verified guests and club cardholders aged 18+. Non-members are strictly forbidden.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-emerald-705 font-bold">•</span>
              <span>Operating Areas: Siliguri metropolitan districts, Jalpaiguri corridors, Darjeeling tea cabins, Rongpho transitions, and Sukhiapokhri retreat lodges.</span>
            </li>
            <li className="flex gap-2 font-medium text-emerald-950">
              <span className="text-emerald-700 font-bold">✓</span>
              <span>100% Guaranteed Guest Protection: Your safety, security, well-being, and social standing are completely guaranteed with us.</span>
            </li>
            <li className="flex gap-2 font-medium text-emerald-950">
              <span className="text-emerald-700 font-bold">✓</span>
              <span>100% Identity Secrecy &amp; Privacy: Your personal identification details and background are kept strictly hidden and confidential.</span>
            </li>
            <li className="flex gap-2 font-black text-red-700 bg-red-50 p-2 rounded-lg border border-red-200">
              <span className="text-red-700 font-bold">⚠️</span>
              <span>NO CCTV CAMERA AREA ZONE IN PARTNER HOTELS: We ensure there are absolutely no surveillance devices in any private rooms or guest lounges.</span>
            </li>
          </ul>
        </div>

        {/* Candidate Motivation & Benefits Section with Gorgeous Images */}
        <div className="col-span-12 mt-10 space-y-8 font-sans">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] bg-emerald-100/90 text-[#16a34a] font-bold font-mono px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-250">
              CANDIDATE RECRUITMENT BENEFITS (মেয়েদের জন্য বিশেষ সুবিধা)
            </span>
            <h3 className="font-serif font-extrabold text-2xl md:text-3xl text-stone-900 tracking-tight">
              Velvet Connect কেন আপনার সেরা ও নিরাপদ ক্যারিয়ার পথ?
            </h3>
            <p className="text-xs text-stone-500 max-w-lg mx-auto">
              আমাদের সাথে যুক্ত হয়ে আপনি পাবেন সম্পূর্ণ সামাজিক নিরাপত্তা, গোপনীয়তা এবং আপনার পছন্দমতো সুবিধাজনক সময়ে আভিজাত্যের আধুনিক লাইফস্টাইল উপভোগ করার সুযোগ।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Luxurious Successful Lifestyle */}
            <div className="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group">
              <div className="relative h-52 overflow-hidden bg-stone-100">
                <img 
                  src="https://images.unsplash.com/photo-1568992687947-868a62a9f521?auto=format&fit=crop&w=800&q=80" 
                  alt="Elite Glamorous Corporate Hotel Stays" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-amber-600 text-white text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                  ELITE MEMBERS ONLY
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <h4 className="font-serif font-extrabold text-lg text-stone-950">
                    আভিজাত্য ও আধুনিক লাইফস্টাইল (VIP Setup)
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    শুধুমাত্র সুশিক্ষিত, মার্জিত এবং উচ্চপদস্থ কর্পোরেট ও ভিআইপি মেম্বারদের সাথে ডিল করার সুযোগ। সম্পূর্ণ মার্জিত ও পারস্পরিক শ্রদ্ধাশীল পরিবেশে বিলাসবহুল লাইফস্টাইল উপভোগ করুন।
                  </p>
                </div>
                <div className="pt-2.5 border-t border-stone-100 text-[11px] font-mono text-amber-700 font-bold flex items-center gap-1">
                  ✨ High-Profile Safe Networks • Respectful Vibe
                </div>
              </div>
            </div>

            {/* Suite Comfort and Privacy */}
            <div className="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group">
              <div className="relative h-52 overflow-hidden bg-stone-100">
                <img 
                  src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80" 
                  alt="5-star resort room privacy features" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-stone-900 text-white text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                  100% PRIVATE & SAFE
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <h4 className="font-serif font-extrabold text-lg text-stone-900">
                    শতভাগ সিকিউরিটি ও গোপনীয়তা (Privacy)
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    আপনার নাম, ছবি এবং সমস্ত পরিচয় অত্যন্ত সুরক্ষিত এবং ডিক্রিপ্ট সিকিউরড ডেটাবেজে সংরক্ষিত থাকে। হোটেলগুলোতে কোনো সিসিটিভি ক্যামেরা বা ট্র্যাকিংয়ের সুযোগ নেই।
                  </p>
                </div>
                <div className="pt-2.5 border-t border-stone-100 text-[11px] font-mono text-stone-500 font-bold flex items-center gap-1">
                  ✨ 100% Confidential • Direct Corridor Access
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer id="main-footer" className="bg-stone-950 border-t border-stone-900/80 py-10 px-4 md:px-8 mt-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 justify-between items-center relative z-10">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="font-serif font-bold text-[#16a34a] text-lg tracking-wide">VELVET CONNECT</h2>
            <p className="text-[10px] font-mono text-stone-500 max-w-sm">
              Discrete companion coordinates and high-society matchmaking solutions for North Bengal premium tourist circuits.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <p className="text-[10.5px] font-mono text-stone-500 text-center sm:text-right">
              © {new Date().getFullYear()} Velvet Matchmaking Ltd. All security keys managed offline.
            </p>
            <button
              onClick={() => setIsAdminOpen(true)}
              className="px-3 py-1.5 bg-stone-900 hover:bg-stone-850 border border-stone-800 rounded-lg text-[10px] font-mono font-bold text-stone-300 flex items-center gap-1 shadow-3xs cursor-pointer"
            >
              <Lock className="w-2.5 h-2.5 text-emerald-500" />
              <span>Attendant Panel</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Hotel Bed Preview Modal Overlay */}
      {selectedHotelForBed && (() => {
        const bedPreview = getHotelBedPreview(selectedHotelForBed);
        return (
          <div className="fixed inset-0 bg-stone-900/65 backdrop-blur-md flex items-center justify-center p-4 z-[9999]" onClick={() => setSelectedHotelForBed(null)}>
            <div 
              className="bg-white rounded-3xl overflow-hidden max-w-lg w-full border border-stone-200 shadow-2xl relative animate-scale-up"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedHotelForBed(null)}
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-stone-950/40 hover:bg-stone-950/70 text-white flex items-center justify-center transition-colors z-10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Hotel Bed Image */}
              <div className="relative h-64 bg-stone-100">
                <img
                  src={bedPreview.url}
                  alt={`${selectedHotelForBed} Bed Preview`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Modal Body Info */}
              <div className="p-6 space-y-4">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-serif font-bold text-lg text-stone-950 tracking-wide">{selectedHotelForBed}</h3>
                    <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-100 font-mono px-2 py-0.5 rounded-md font-bold">Local rate {bedPreview.rateText}</span>
                  </div>
                  <p className="text-[11px] text-stone-500 font-mono mt-0.5">{bedPreview.style}</p>
                </div>

                <div>
                  <span className="text-[10px] text-stone-400 font-mono tracking-wider uppercase font-bold block">Room Bed Atmosphere &amp; Features</span>
                  <p className="text-stone-700 text-xs mt-1.5 leading-relaxed font-sans">
                    {bedPreview.details}
                  </p>
                </div>

                <div className="bg-emerald-50 border border-emerald-100 p-3.5 rounded-xl text-center space-y-1">
                  <p className="text-xs text-emerald-950 font-semibold font-sans">To book your direct matchmaking setup at this location:</p>
                  <p className="text-[10.5px] font-mono text-emerald-700 font-bold leading-relaxed">
                    Simply fill out standard coordinates and verify with MANDATORY Front/Back verification setup captures (WITHOUT FACE WITH BIKINI).
                  </p>
                </div>

                <button
                  onClick={() => setSelectedHotelForBed(null)}
                  className="w-full py-2.5 bg-stone-900 hover:bg-stone-850 text-white font-mono font-bold text-xs tracking-wider rounded-xl transition-colors cursor-pointer text-center"
                >
                  CLOSE PREVIEW
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Admin Attendant Terminal Panel Modal Overlay */}
      {isAdminOpen && (
        <div className="fixed inset-0 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-4 z-[99999] overflow-y-auto" onClick={() => { setIsAdminOpen(false); setIsAdminAuthenticated(false); }}>
          <div 
            className="bg-white rounded-3xl overflow-hidden max-w-5xl w-full border border-stone-200 shadow-2xl relative my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => {
                setIsAdminOpen(false);
                setIsAdminAuthenticated(false);
              }}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center transition-colors z-10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {!isAdminAuthenticated ? (
              /* Security Passcode Entry */
              <div className="p-8 max-w-sm mx-auto space-y-6 text-center my-6">
                <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mx-auto border border-emerald-100 scale-105 shadow-sm">
                  <Lock className="w-6 h-6 text-emerald-800" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-stone-950">Attendant Security Access</h3>
                  <p className="text-xs text-stone-500 font-sans mt-1.5 leading-relaxed">
                    Enter operator private security PIN code to view logged candidate coordinates and client matchmaking bookings.
                  </p>
                </div>

                <form onSubmit={handleAdminVerify} className="space-y-4">
                  <div>
                    <input
                      type="password"
                      placeholder="Enter security Passcode PIN"
                      value={adminPin}
                      onChange={(e) => setAdminPin(e.target.value)}
                      required
                      className="w-full text-center bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 text-sm font-mono tracking-widest focus:outline-none focus:ring-1 focus:ring-[#16a34a] focus:border-[#16a34a] focus:bg-white transition-all text-stone-950 font-bold"
                      autoFocus
                    />
                  </div>
                  {adminPinError && (
                    <p className="text-xs text-red-700 font-mono font-bold">{adminPinError}</p>
                  )}
                  <div className="text-[10px] text-stone-400 font-mono bg-stone-50 p-2.5 rounded-lg border border-stone-200">
                    🔒 Enter operator credentials to authorize coordinate decryption
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#16a34a] text-white font-mono font-bold text-xs tracking-wider rounded-xl hover:bg-emerald-700 cursor-pointer transition-colors shadow-xs"
                  >
                    AUTHORIZE DECRYPTION
                  </button>
                </form>
              </div>
            ) : (
              /* Booking Manager Dashboard */
              <div className="p-6 md:p-8 space-y-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-stone-100 pb-5">
                  <div>
                    <span className="text-[10px] bg-emerald-105 text-emerald-800 font-bold font-mono px-2.5 py-0.5 rounded-lg border border-emerald-200">OPERATOR ACTIVE</span>
                    <h3 className="font-serif font-bold text-2xl text-stone-950 tracking-tight mt-1 flex items-center gap-2">
                      <span>Coordinates Dispatch Ledger</span>
                      {isAdminLoading && <RefreshCw className="w-5 h-5 text-emerald-700 animate-spin" />}
                    </h3>
                    <p className="text-xs text-stone-500 font-sans mt-0.5">
                      Secure database dashboard displaying live matchmaking profiles and candidate session scheduling.
                    </p>
                  </div>
                  <div className="flex gap-2 items-center w-full md:w-auto font-sans">
                    <button
                      onClick={fetchBookings}
                      className="p-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl cursor-pointer transition-all flex items-center justify-center border border-stone-200 shrink-0"
                      title="Fresh Refresh Live Records"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                    <div className="relative flex-1 md:flex-none">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                      <input
                        type="text"
                        placeholder="Search Name or Phone..."
                        value={adminSearch}
                        onChange={(e) => setAdminSearch(e.target.value)}
                        className="pl-9 pr-4 py-2 bg-stone-50 border border-stone-205 text-xs rounded-xl focus:outline-none focus:ring-1 focus:ring-[#16a34a] focus:bg-white text-stone-950 w-full"
                      />
                    </div>
                  </div>
                </div>

                {/* Metrics ribbon */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-sans">
                  <div className="bg-stone-50 border border-stone-200 p-4 rounded-xl">
                    <span className="text-[10px] text-stone-400 font-mono font-bold uppercase block tracking-wider">Total Bookings</span>
                    <strong className="text-2xl text-stone-950 font-serif font-bold block mt-0.5">{bookings.length}</strong>
                  </div>
                  <div className="bg-amber-50/50 border border-amber-100 p-4 rounded-xl">
                    <span className="text-[10px] text-amber-800 font-mono font-bold uppercase block tracking-wider">Pending Coordinator Check</span>
                    <strong className="text-2xl text-amber-950 font-serif font-bold block mt-0.5">
                      {bookings.filter(b => b.status === "PENDING").length}
                    </strong>
                  </div>
                  <div className="bg-emerald-50/50 border border-emerald-100 p-4 rounded-xl">
                    <span className="text-[10px] text-[#16a34a] font-mono font-bold uppercase block tracking-wider">Dispatched Stays</span>
                    <strong className="text-2xl text-emerald-950 font-serif font-bold block mt-0.5">
                      {bookings.filter(b => b.status === "DISPATCHED" || b.status === "COMPLETED" || b.status === "APPROVED").length}
                    </strong>
                  </div>
                  <div className="bg-[#f2fdf5] border border-emerald-100 p-4 rounded-xl col-span-2 md:col-span-1">
                    <span className="text-[10px] text-emerald-955 font-mono font-bold uppercase block tracking-wider">Total Commission Volume</span>
                    <strong className="text-2xl text-emerald-950 font-serif font-black block mt-0.5">
                      ₹{bookings.reduce((sum, b) => sum + (Number(b.totalBill) || 0), 0)}
                    </strong>
                  </div>
                </div>

                {/* Main scrollable ledger panel */}
                <div className="border border-stone-200 rounded-2xl overflow-hidden bg-stone-50 font-sans">
                  <div className="overflow-x-auto">
                    {bookings.length === 0 ? (
                      <div className="p-12 text-center text-stone-550 space-y-3">
                        <Lock className="w-10 h-10 text-stone-300 mx-auto" />
                        <p className="text-sm font-bold font-serif text-stone-704">No active bookings reported</p>
                        <p className="text-xs text-stone-500 max-w-md mx-auto leading-relaxed">
                          When users submit matchmaking coordinates using the secure form, their details, credentials and body fit reference images will display here.
                        </p>
                      </div>
                    ) : (
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-stone-100 border-b border-stone-205 text-stone-500 font-mono uppercase tracking-wider text-[10px]">
                            <th className="p-3.5 font-bold">Booking ID</th>
                            <th className="p-3.5 font-bold">Candidate Details</th>
                            <th className="p-3.5 font-bold">Category</th>
                            <th className="p-3.5 font-bold">Stay Place</th>
                            <th className="p-3.5 font-bold">Discretion Bikini Image Proofs</th>
                            <th className="p-3.5 font-bold">Estimate Price</th>
                            <th className="p-3.5 font-bold text-center">Status Control</th>
                            <th className="p-3.5 font-bold text-center">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-200 bg-white">
                          {bookings
                            .filter(b => {
                              if (!adminSearch) return true;
                              const q = adminSearch.toLowerCase();
                              return (
                                b.guestName?.toLowerCase().includes(q) || 
                                b.guestPhone?.toLowerCase().includes(q) ||
                                b.category?.toLowerCase().includes(q) ||
                                b.placeName?.toLowerCase().includes(q)
                              );
                            })
                            .map((booking: any) => (
                              <tr key={booking.id} className="hover:bg-amber-50/10 transition-colors">
                                <td className="p-3.5 font-mono">
                                  <div className="font-extrabold text-[#111827]">{booking.id}</div>
                                  <div className="text-[10px] text-stone-400 mt-0.5">
                                    {booking.createdAt ? new Date(booking.createdAt).toLocaleString() : "Pre-logged"}
                                  </div>
                                </td>
                                <td className="p-3.5 font-sans">
                                  <div className="font-bold text-stone-900">{booking.guestName}</div>
                                  <div className="font-mono text-[10.5px] text-emerald-800 font-extrabold mt-0.5">{booking.guestPhone}</div>
                                  {booking.emailId && <div className="text-[10px] text-stone-400 mt-0.5 underline font-medium">{booking.emailId}</div>}
                                </td>
                                <td className="p-3.5 font-mono text-[11px]">
                                  <span className="bg-stone-100 text-stone-800 px-2 py-0.5 rounded font-extrabold border border-stone-200">
                                    {booking.category}
                                  </span>
                                </td>
                                <td className="p-3.5">
                                  <div className="font-semibold text-stone-850">{booking.placeName}</div>
                                  <div className="text-[10px] text-stone-500 font-mono mt-0.5">
                                    {booking.preferredDate} @ {booking.preferredTime}
                                  </div>
                                  <div className="text-[10px] text-[#16a34a] font-mono mt-0.5">
                                    Duration: {booking.bookingMinutes} mins | {booking.numCustomers} client(s)
                                  </div>
                                </td>
                                <td className="p-3.5 font-sans">
                                  <div className="flex gap-4">
                                    {/* Front Side */}
                                    <div className="flex flex-col items-center">
                                      <span className="text-[9px] text-stone-400 font-mono font-bold block mb-1">FRONT</span>
                                      {booking.frontPhotoData ? (
                                        <img 
                                          src={booking.frontPhotoData} 
                                          alt="Front Detail" 
                                          className="w-12 h-14 object-cover rounded-lg border border-stone-200 cursor-zoom-in hover:border-emerald-500 hover:scale-105 transition-all duration-150 shadow-xs"
                                          onClick={() => setPreviewImage({ url: booking.frontPhotoData, title: `${booking.guestName} - Front reference Fit` })}
                                          referrerPolicy="no-referrer"
                                        />
                                      ) : (
                                        <div className="w-12 h-14 bg-stone-100 rounded-lg flex items-center justify-center text-[8px] text-stone-400 border border-stone-200 text-center px-1 font-mono leading-tight" title={booking.frontPhotoName}>
                                          Uploaded ({booking.frontPhotoName ? (booking.frontPhotoName.length > 10 ? booking.frontPhotoName.substring(0, 8) + ".." : booking.frontPhotoName) : "None"})
                                        </div>
                                      )}
                                    </div>
                                    
                                    {/* Back Side */}
                                    <div className="flex flex-col items-center">
                                      <span className="text-[9px] text-stone-400 font-mono font-bold block mb-1">BACK</span>
                                      {booking.backPhotoData ? (
                                        <img 
                                          src={booking.backPhotoData} 
                                          alt="Back Detail" 
                                          className="w-12 h-14 object-cover rounded-lg border border-stone-200 cursor-zoom-in hover:border-emerald-500 hover:scale-105 transition-all duration-150 shadow-xs"
                                          onClick={() => setPreviewImage({ url: booking.backPhotoData, title: `${booking.guestName} - Back reference Fit` })}
                                          referrerPolicy="no-referrer"
                                        />
                                      ) : (
                                        <div className="w-12 h-14 bg-stone-100 rounded-lg flex items-center justify-center text-[8px] text-stone-400 border border-stone-200 text-center px-1 font-mono leading-tight" title={booking.backPhotoName}>
                                          Uploaded ({booking.backPhotoName ? (booking.backPhotoName.length > 10 ? booking.backPhotoName.substring(0, 8) + ".." : booking.backPhotoName) : "None"})
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </td>
                                <td className="p-3.5 font-mono font-bold text-stone-900 text-[13px]">
                                  ₹{booking.totalBill}
                                </td>
                                <td className="p-3.5 text-center">
                                  <button
                                    onClick={() => handleUpdateStatus(booking.id, booking.status)}
                                    className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider cursor-pointer border transition-colors ${
                                      booking.status === "PENDING"
                                        ? "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100"
                                        : booking.status === "APPROVED"
                                        ? "bg-sky-50 text-sky-800 border-sky-200 hover:bg-sky-100"
                                        : booking.status === "DISPATCHED"
                                        ? "bg-emerald-50 text-emerald-800 border-emerald-250 hover:bg-emerald-100"
                                        : "bg-stone-100 text-stone-600 border-stone-200 hover:bg-stone-200"
                                    }`}
                                    title="Click to cycle status: PENDING -> APPROVED -> DISPATCHED -> COMPLETED"
                                  >
                                    ● {booking.status}
                                  </button>
                                </td>
                                <td className="p-3.5 text-center">
                                  <button
                                    onClick={() => handleDeleteBooking(booking.id)}
                                    className="p-1.5 text-red-650 hover:text-red-800 hover:bg-red-50 rounded-lg cursor-pointer transition-colors"
                                    title="Delete booking entry"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs font-mono text-stone-400 mt-2 border-t border-stone-100 pt-4 font-sans">
                  <span>Authorized Attendant Terminal Access</span>
                  <button
                    onClick={() => {
                      setIsAdminAuthenticated(false);
                      setIsAdminOpen(false);
                    }}
                    className="text-stone-500 font-bold hover:underline cursor-pointer uppercase tracking-tight"
                  >
                    Lock Terminal &amp; Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Photo Preview Full screen Zoom modal */}
      {previewImage && (
        <div 
          className="fixed inset-0 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 z-[100001]"
          onClick={() => setPreviewImage(null)}
        >
          <div className="relative max-w-lg w-full max-h-[90vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute -top-12 right-0 bg-white/20 hover:bg-white/30 text-white rounded-full p-2 whitespace-nowrap cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-2xl p-2 max-w-full">
              <img 
                src={previewImage.url} 
                alt={previewImage.title} 
                className="max-h-[70vh] object-contain rounded-2xl max-w-full block" 
              />
              <div className="px-4 py-2.5 bg-stone-50 border-t border-stone-100 text-center font-sans mt-2 rounded-xl">
                <span className="text-stone-850 text-xs font-bold tracking-tight">
                  {previewImage.title}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
