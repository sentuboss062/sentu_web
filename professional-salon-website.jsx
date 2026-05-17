import React, { useState, useEffect } from 'react';

export default function ProfessionalSalon() {
  const [currentTab, setCurrentTab] = useState('home');
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [salonInfo, setSalonInfo] = useState({
    name: "Elegance Beauty Studio",
    phone: "+91-7314-123456",
    email: "hello@elegancebeauty.com",
    address: "123 Beauty Street, Indore, MP 452010",
    description: "Your destination for premium beauty and wellness treatments",
    tagline: "Transforming Beauty, Enhancing Confidence",
    openHours: "10:00 AM - 8:00 PM (Mon-Sun)",
    avgRating: 4.8,
    totalReviews: 147
  });

  const [services, setServices] = useState([
    { id: 1, name: "Hair Cutting", duration: 45, price: 300, category: "Hair Care", description: "Professional haircut with styling", icon: "scissors" },
    { id: 2, name: "Hair Coloring", duration: 120, price: 1500, category: "Hair Care", description: "Full color treatment with premium dyes", icon: "palette" },
    { id: 3, name: "Hair Spa Treatment", duration: 90, price: 800, category: "Hair Care", description: "Nourishing spa treatment for healthy hair", icon: "flower" },
    { id: 4, name: "Facial Treatment", duration: 60, price: 800, category: "Skincare", description: "Deep cleansing and rejuvenating facial", icon: "circle" },
    { id: 5, name: "Bridal Makeup", duration: 90, price: 2500, category: "Makeup", description: "Complete bridal makeup service", icon: "heart" },
    { id: 6, name: "Party Makeup", duration: 60, price: 1200, category: "Makeup", description: "Professional party makeup", icon: "sparkles" },
    { id: 7, name: "Threading", duration: 30, price: 150, category: "Threading", description: "Eyebrow and facial threading", icon: "line" },
    { id: 8, name: "Manicure", duration: 45, price: 400, category: "Nails", description: "Complete hand care and nail polish", icon: "finger" }
  ]);

  const [staff, setStaff] = useState([
    { id: 1, name: "Priya Sharma", role: "Lead Hair Stylist", experience: "8 years", specialization: "Hair Care, Coloring", image: "👩‍🦱", rating: 4.9 },
    { id: 2, name: "Anjali Verma", role: "Makeup Artist", experience: "6 years", specialization: "Bridal, Party Makeup", image: "💄", rating: 4.8 },
    { id: 3, name: "Deepa Singh", role: "Skincare Specialist", experience: "7 years", specialization: "Facials, Threading", image: "✨", rating: 4.7 },
    { id: 4, name: "Neha Patel", role: "Nail Technician", experience: "5 years", specialization: "Manicure, Pedicure", image: "💅", rating: 4.8 }
  ]);

  const [gallery, setGallery] = useState([
    { id: 1, title: "Bridal Makeup 2024", category: "Makeup", color: "from-pink-500 to-rose-500", likes: 342 },
    { id: 2, title: "Hair Transformation", category: "Hair Care", color: "from-amber-500 to-orange-500", likes: 298 },
    { id: 3, title: "Glowing Facial Results", category: "Skincare", color: "from-green-500 to-emerald-500", likes: 276 },
    { id: 4, title: "Wedding Season Special", category: "Makeup", color: "from-purple-500 to-pink-500", likes: 325 },
    { id: 5, title: "Hair Spa Benefits", category: "Hair Care", color: "from-blue-500 to-cyan-500", likes: 287 },
    { id: 6, title: "Festival Makeup Look", category: "Makeup", color: "from-yellow-500 to-orange-500", likes: 301 }
  ]);

  const [reviews, setReviews] = useState([
    { id: 1, name: "Sneha Mishra", rating: 5, text: "Amazing service! Priya is fantastic. Will definitely come back.", date: "2024-01-15", service: "Hair Coloring" },
    { id: 2, name: "Pooja Yadav", rating: 5, text: "Best bridal makeup I've ever had. Highly recommended!", date: "2024-01-10", service: "Bridal Makeup" },
    { id: 3, name: "Rahni Chopra", rating: 4, text: "Great experience, professional staff and clean environment.", date: "2024-01-08", service: "Facial Treatment" },
    { id: 4, name: "Divya Sharma", rating: 5, text: "Love this salon! Best place for all beauty needs.", date: "2024-01-05", service: "Hair Cutting" },
    { id: 5, name: "Anisha Verma", rating: 5, text: "Excellent service and very affordable prices!", date: "2024-01-02", service: "Party Makeup" }
  ]);

  const [bookings, setBookings] = useState([
    { id: 1, name: "Deepa Kumar", service: "Hair Cutting", date: "2024-01-20", time: "02:00 PM", staff: "Priya Sharma", status: "Confirmed", phone: "+91-9876543210", email: "deepa@email.com" },
    { id: 2, name: "Megha Singh", service: "Facial Treatment", date: "2024-01-21", time: "04:30 PM", staff: "Deepa Singh", status: "Pending", phone: "+91-9876543211", email: "megha@email.com" }
  ]);

  const [newReview, setNewReview] = useState({ name: '', rating: 5, text: '', service: 'Hair Cutting' });
  const [editingSalon, setEditingSalon] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', serviceId: services[0].id, staffId: staff[0].id, date: '', time: ''
  });

  const handleAddService = () => {
    const newService = {
      id: Math.max(...services.map(s => s.id), 0) + 1,
      name: "New Service",
      duration: 60,
      price: 500,
      category: "Other",
      description: "Service description",
      icon: "sparkles"
    };
    setServices([...services, newService]);
  };

  const handleUpdateService = (id, field, value) => {
    setServices(services.map(s =>
      s.id === id ? { ...s, [field]: field === 'duration' || field === 'price' ? parseInt(value) : value } : s
    ));
  };

  const handleDeleteService = (id) => {
    setServices(services.filter(s => s.id !== id));
  };

  const handleAddStaff = () => {
    const newStaff = {
      id: Math.max(...staff.map(s => s.id), 0) + 1,
      name: "New Staff Member",
      role: "Specialist",
      experience: "1 year",
      specialization: "All Services",
      image: "👤",
      rating: 4.5
    };
    setStaff([...staff, newStaff]);
  };

  const handleUpdateStaff = (id, field, value) => {
    setStaff(staff.map(s =>
      s.id === id ? { ...s, [field]: field === 'rating' ? parseFloat(value) : value } : s
    ));
  };

  const handleDeleteStaff = (id) => {
    setStaff(staff.filter(s => s.id !== id));
  };

  const handleAddReview = () => {
    if (!newReview.name || !newReview.text) return;
    setReviews([...reviews, {
      id: Math.max(...reviews.map(r => r.id), 0) + 1,
      ...newReview,
      date: new Date().toISOString().split('T')[0]
    }]);
    setNewReview({ name: '', rating: 5, text: '', service: 'Hair Cutting' });
  };

  const handleBooking = (e) => {
    e.preventDefault();
    if (!formData.date || !formData.time) {
      alert('Please select date and time');
      return;
    }
    const service = services.find(s => s.id === parseInt(formData.serviceId));
    const staffMember = staff.find(s => s.id === parseInt(formData.staffId));
    const booking = {
      id: Math.max(...bookings.map(b => b.id), 0) + 1,
      ...formData,
      serviceName: service.name,
      staffName: staffMember.name,
      status: 'Pending'
    };
    setBookings([...bookings, booking]);
    setFormData({ name: '', phone: '', email: '', serviceId: services[0].id, staffId: staff[0].id, date: '', time: '' });
    setShowBookingForm(false);
    alert('✓ Booking confirmed! You will receive an SMS and email confirmation shortly.');
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const bgClass = darkMode ? 'bg-slate-950 text-slate-50' : 'bg-white text-slate-900';
  const cardClass = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';
  const accentClass = darkMode ? 'bg-amber-600 hover:bg-amber-700' : 'bg-amber-500 hover:bg-amber-600';

  return (
    <div className={`${bgClass} min-h-screen transition-colors duration-300 font-sans`}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        
        @keyframes slideIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        @keyframes shimmer { 0% { background-position: -1000px 0; } 100% { background-position: 1000px 0; } }
        
        .animate-slideIn { animation: slideIn 0.5s ease-out; }
        .animate-fadeIn { animation: fadeIn 0.6s ease-in; }
        .hover-lift { transition: all 0.3s ease; }
        .hover-lift:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,0.15); }
        
        .gradient-luxury { background: linear-gradient(135deg, #d4af37 0%, #f4d03f 50%, #d4af37 100%); }
        .gradient-text { background: linear-gradient(135deg, #d4af37 0%, #f4d03f 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        
        input, textarea, select { 
          width: 100%; padding: 10px 12px; border-radius: 8px; border: 1px solid;
          font-size: 14px; font-family: inherit; transition: all 0.3s;
        }
        input:focus, textarea:focus, select:focus { outline: none; box-shadow: 0 0 0 3px rgba(217, 119, 6, 0.1); }
        
        button { transition: all 0.3s ease; cursor: pointer; }
        button:active { transform: scale(0.98); }
        
        .tag { display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 500; }
        .stars { color: #f59e0b; }
        
        .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; }
      `}</style>

      {/* Header */}
      <header className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} border-b sticky top-0 z-40`}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg">
              <span className="text-xl">☰</span>
            </button>
            <div>
              <h1 className="text-2xl font-bold gradient-text">{salonInfo.name}</h1>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{salonInfo.tagline}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={toggleDarkMode} className={`p-2 rounded-lg ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
              {darkMode ? '☀️' : '🌙'}
            </button>
            <div className="text-right">
              <p className="text-sm font-semibold">{salonInfo.phone}</p>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{salonInfo.email}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-80px)]">
        {/* Sidebar Navigation */}
        <nav className={`${sidebarOpen ? 'w-64' : 'w-0'} overflow-hidden transition-all duration-300 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'} border-r`}>
          <div className="p-6 space-y-4">
            {[
              { id: 'home', label: 'Dashboard', icon: '📊' },
              { id: 'services', label: 'Services', icon: '💅' },
              { id: 'staff', label: 'Staff Management', icon: '👥' },
              { id: 'bookings', label: 'Bookings', icon: '📅' },
              { id: 'gallery', label: 'Gallery', icon: '🖼️' },
              { id: 'reviews', label: 'Reviews', icon: '⭐' },
              { id: 'settings', label: 'Settings', icon: '⚙️' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                  currentTab === item.id
                    ? `${accentClass} text-white font-semibold`
                    : `${darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-200'}`
                }`}
              >
                <span className="mr-2">{item.icon}</span> {item.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto p-6 space-y-6 animate-fadeIn">

            {/* DASHBOARD */}
            {currentTab === 'home' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Services', value: services.length, icon: '💅' },
                    { label: 'Staff Members', value: staff.length, icon: '👥' },
                    { label: 'Total Bookings', value: bookings.length, icon: '📅' },
                    { label: 'Average Rating', value: salonInfo.avgRating, icon: '⭐' }
                  ].map((stat, idx) => (
                    <div key={idx} className={`${cardClass} rounded-lg p-6 border hover-lift`}>
                      <div className="text-3xl mb-2">{stat.icon}</div>
                      <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{stat.label}</p>
                      <p className="text-3xl font-bold mt-2">{stat.value}</p>
                    </div>
                  ))}
                </div>

                <div className={`${cardClass} rounded-lg p-6 border`}>
                  <h3 className="text-xl font-bold mb-4">Welcome to Your Salon Dashboard</h3>
                  <p className={`${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-4`}>
                    Manage all aspects of your salon from this central hub. Use the navigation menu to access different sections.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button onClick={() => setCurrentTab('bookings')} className={`${accentClass} text-white py-3 rounded-lg font-semibold hover-lift`}>
                      📅 View Bookings
                    </button>
                    <button onClick={() => setCurrentTab('services')} className={`${accentClass} text-white py-3 rounded-lg font-semibold hover-lift`}>
                      💅 Manage Services
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className={`${cardClass} rounded-lg p-6 border`}>
                    <h3 className="text-lg font-bold mb-4">📊 Recent Bookings</h3>
                    <div className="space-y-3">
                      {bookings.slice(-3).map(booking => (
                        <div key={booking.id} className={`${darkMode ? 'bg-slate-800' : 'bg-slate-50'} p-3 rounded-lg text-sm`}>
                          <p className="font-semibold">{booking.name}</p>
                          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{booking.serviceName} • {booking.date} {booking.time}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={`${cardClass} rounded-lg p-6 border`}>
                    <h3 className="text-lg font-bold mb-4">⭐ Latest Reviews</h3>
                    <div className="space-y-3">
                      {reviews.slice(-3).map(review => (
                        <div key={review.id} className={`${darkMode ? 'bg-slate-800' : 'bg-slate-50'} p-3 rounded-lg text-sm`}>
                          <div className="flex justify-between">
                            <p className="font-semibold">{review.name}</p>
                            <span className="stars">{'★'.repeat(review.rating)}</span>
                          </div>
                          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{review.text.substring(0, 50)}...</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SERVICES */}
            {currentTab === 'services' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-3xl font-bold">Services & Pricing</h2>
                  <button onClick={handleAddService} className={`${accentClass} text-white px-6 py-2 rounded-lg font-semibold hover-lift`}>
                    + Add Service
                  </button>
                </div>

                <div className="space-y-6">
                  {[...new Set(services.map(s => s.category))].map(category => (
                    <div key={category}>
                      <h3 className={`text-lg font-bold mb-4 ${darkMode ? 'text-amber-400' : 'text-amber-600'}`}>{category}</h3>
                      <div className="grid grid-cols-1 gap-4">
                        {services.filter(s => s.category === category).map(service => (
                          <div key={service.id} className={`${cardClass} rounded-lg p-5 border hover-lift`}>
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                              <div className="md:col-span-2">
                                <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Service Name</label>
                                <input value={service.name} onChange={(e) => handleUpdateService(service.id, 'name', e.target.value)} 
                                  className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`} />
                              </div>
                              <div>
                                <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Duration (min)</label>
                                <input type="number" value={service.duration} onChange={(e) => handleUpdateService(service.id, 'duration', e.target.value)}
                                  className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`} />
                              </div>
                              <div>
                                <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Price (₹)</label>
                                <input type="number" value={service.price} onChange={(e) => handleUpdateService(service.id, 'price', e.target.value)}
                                  className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`} />
                              </div>
                              <button onClick={() => handleDeleteService(service.id)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg">
                                🗑️
                              </button>
                            </div>
                            <div className="mt-4">
                              <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Description</label>
                              <textarea value={service.description} onChange={(e) => handleUpdateService(service.id, 'description', e.target.value)}
                                className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`} rows="2" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STAFF MANAGEMENT */}
            {currentTab === 'staff' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-3xl font-bold">Staff Management</h2>
                  <button onClick={handleAddStaff} className={`${accentClass} text-white px-6 py-2 rounded-lg font-semibold hover-lift`}>
                    + Add Staff
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {staff.map(member => (
                    <div key={member.id} className={`${cardClass} rounded-lg p-6 border hover-lift`}>
                      <div className="flex justify-between items-start mb-4">
                        <div className="text-4xl">{member.image}</div>
                        <button onClick={() => handleDeleteStaff(member.id)} className="text-red-500 hover:text-red-700 text-xl">✕</button>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Name</label>
                          <input value={member.name} onChange={(e) => handleUpdateStaff(member.id, 'name', e.target.value)}
                            className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`} />
                        </div>
                        <div>
                          <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Role</label>
                          <input value={member.role} onChange={(e) => handleUpdateStaff(member.id, 'role', e.target.value)}
                            className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`} />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Experience</label>
                            <input value={member.experience} onChange={(e) => handleUpdateStaff(member.id, 'experience', e.target.value)}
                              className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`} />
                          </div>
                          <div>
                            <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Rating</label>
                            <input type="number" step="0.1" value={member.rating} onChange={(e) => handleUpdateStaff(member.id, 'rating', e.target.value)}
                              className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`} />
                          </div>
                        </div>
                        <div>
                          <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Specialization</label>
                          <input value={member.specialization} onChange={(e) => handleUpdateStaff(member.id, 'specialization', e.target.value)}
                            className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`} />
                        </div>
                      </div>
                      <div className="mt-4 p-3 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-slate-800 dark:to-slate-800 rounded-lg text-center">
                        <p className="text-sm font-bold text-amber-700">⭐ {member.rating} Rating</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* BOOKINGS */}
            {currentTab === 'bookings' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-3xl font-bold">Appointment Bookings</h2>
                  <button onClick={() => setShowBookingForm(!showBookingForm)} className={`${accentClass} text-white px-6 py-2 rounded-lg font-semibold hover-lift`}>
                    + New Booking
                  </button>
                </div>

                {showBookingForm && (
                  <div className={`${cardClass} rounded-lg p-6 border`}>
                    <h3 className="text-lg font-bold mb-4">Create New Appointment</h3>
                    <form onSubmit={handleBooking} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Customer Name</label>
                        <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder="Full name" className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`} />
                      </div>
                      <div>
                        <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Phone</label>
                        <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          placeholder="+91-XXXXXXXXXX" className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`} />
                      </div>
                      <div>
                        <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Email</label>
                        <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
                          placeholder="email@example.com" className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`} />
                      </div>
                      <div>
                        <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Service</label>
                        <select value={formData.serviceId} onChange={(e) => setFormData({...formData, serviceId: e.target.value})}
                          className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`}>
                          {services.map(s => <option key={s.id} value={s.id}>{s.name} (₹{s.price})</option>)}
                        </select>
                      </div>
                      <div>
                        <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Staff Member</label>
                        <select value={formData.staffId} onChange={(e) => setFormData({...formData, staffId: e.target.value})}
                          className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`}>
                          {staff.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Date</label>
                        <input type="date" required value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})}
                          className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`} />
                      </div>
                      <div>
                        <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Time</label>
                        <input type="time" required value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})}
                          className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`} />
                      </div>
                      <button type="submit" className={`${accentClass} text-white rounded-lg font-semibold h-fit mt-6 hover-lift`}>
                        ✓ Confirm Booking
                      </button>
                    </form>
                  </div>
                )}

                <div className="space-y-4">
                  <h3 className="text-lg font-bold">All Bookings ({bookings.length})</h3>
                  {bookings.map(booking => (
                    <div key={booking.id} className={`${cardClass} rounded-lg p-6 border hover-lift`}>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <p className="font-bold">{booking.name}</p>
                          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{booking.phone}</p>
                          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{booking.email}</p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{booking.serviceName}</p>
                          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>📅 {booking.date}</p>
                          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>⏰ {booking.time}</p>
                        </div>
                        <div>
                          <p className="text-sm">👤 {booking.staffName}</p>
                          <div className="mt-2 inline-block">
                            <span className={`tag ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'}`}>
                              {booking.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* GALLERY */}
            {currentTab === 'gallery' && (
              <div className="space-y-6">
                <h2 className="text-3xl font-bold">Photo Gallery</h2>
                <p className={`${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Showcase your best work and inspire customers with professional salon photos.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {gallery.map(item => (
                    <div key={item.id} className={`${cardClass} rounded-lg overflow-hidden border hover-lift`}>
                      <div className={`h-40 bg-gradient-to-br ${item.color} relative cursor-pointer hover:opacity-90 transition-opacity flex items-center justify-center`}>
                        <div className="text-center">
                          <p className="text-4xl">📸</p>
                          <p className="text-white text-sm mt-2 font-semibold">{item.title}</p>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex justify-between items-center">
                          <span className={`tag ${darkMode ? 'bg-slate-800 text-amber-400' : 'bg-amber-100 text-amber-800'}`}>{item.category}</span>
                          <span className="text-sm">❤️ {item.likes}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={`${cardClass} rounded-lg p-6 border`}>
                  <h3 className="text-lg font-bold mb-4">📤 Upload New Photos</h3>
                  <div className={`border-2 border-dashed ${darkMode ? 'border-slate-700' : 'border-slate-300'} rounded-lg p-8 text-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors`}>
                    <p className="text-2xl mb-2">📷</p>
                    <p className="font-semibold">Drag and drop your images here</p>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>or click to select files</p>
                    <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>Max 10MB per image</p>
                  </div>
                </div>
              </div>
            )}

            {/* REVIEWS */}
            {currentTab === 'reviews' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className={`${cardClass} rounded-lg p-6 border`}>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Overall Rating</p>
                    <p className="text-4xl font-bold gradient-text mt-2">{salonInfo.avgRating}</p>
                    <p className="text-sm stars mt-1">{'★'.repeat(Math.round(salonInfo.avgRating))}</p>
                  </div>
                  <div className={`${cardClass} rounded-lg p-6 border`}>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Total Reviews</p>
                    <p className="text-4xl font-bold mt-2">{reviews.length}</p>
                  </div>
                  <div className={`${cardClass} rounded-lg p-6 border`}>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>5-Star Reviews</p>
                    <p className="text-4xl font-bold mt-2">{reviews.filter(r => r.rating === 5).length}</p>
                  </div>
                </div>

                <div className={`${cardClass} rounded-lg p-6 border`}>
                  <h3 className="text-lg font-bold mb-4">Add New Review</h3>
                  <div className="space-y-4">
                    <input type="text" placeholder="Customer name" value={newReview.name} onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                      className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`} />
                    <select value={newReview.service} onChange={(e) => setNewReview({...newReview, service: e.target.value})}
                      className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`}>
                      {services.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                    </select>
                    <div>
                      <label className={`text-sm font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Rating</label>
                      <div className="flex gap-2 mt-2">
                        {[1,2,3,4,5].map(i => (
                          <button key={i} onClick={() => setNewReview({...newReview, rating: i})} className={`text-2xl ${i <= newReview.rating ? 'text-amber-500' : 'text-gray-300'}`}>
                            ★
                          </button>
                        ))}
                      </div>
                    </div>
                    <textarea placeholder="Review text..." value={newReview.text} onChange={(e) => setNewReview({...newReview, text: e.target.value})}
                      className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`} rows="3" />
                    <button onClick={handleAddReview} className={`${accentClass} text-white px-6 py-2 rounded-lg font-semibold w-full hover-lift`}>
                      + Add Review
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-bold">Customer Reviews</h3>
                  {reviews.map(review => (
                    <div key={review.id} className={`${cardClass} rounded-lg p-6 border hover-lift`}>
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="font-bold">{review.name}</p>
                          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{review.service} • {review.date}</p>
                        </div>
                        <span className="stars text-lg">{'★'.repeat(review.rating)}</span>
                      </div>
                      <p className={`${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>{review.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SETTINGS */}
            {currentTab === 'settings' && (
              <div className="space-y-6">
                <h2 className="text-3xl font-bold">Salon Settings</h2>

                <div className={`${cardClass} rounded-lg p-6 border`}>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold">Salon Information</h3>
                    <button onClick={() => setEditingSalon(!editingSalon)} className={`${accentClass} text-white px-4 py-1 rounded-lg text-sm hover-lift`}>
                      {editingSalon ? 'Done' : 'Edit'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {editingSalon ? (
                      <>
                        <div>
                          <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Salon Name</label>
                          <input value={salonInfo.name} onChange={(e) => setSalonInfo({...salonInfo, name: e.target.value})}
                            className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`} />
                        </div>
                        <div>
                          <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Phone</label>
                          <input value={salonInfo.phone} onChange={(e) => setSalonInfo({...salonInfo, phone: e.target.value})}
                            className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`} />
                        </div>
                        <div className="md:col-span-2">
                          <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Email</label>
                          <input value={salonInfo.email} onChange={(e) => setSalonInfo({...salonInfo, email: e.target.value})}
                            className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`} />
                        </div>
                        <div className="md:col-span-2">
                          <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Address</label>
                          <textarea value={salonInfo.address} onChange={(e) => setSalonInfo({...salonInfo, address: e.target.value})}
                            className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`} rows="2" />
                        </div>
                        <div className="md:col-span-2">
                          <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Tagline</label>
                          <input value={salonInfo.tagline} onChange={(e) => setSalonInfo({...salonInfo, tagline: e.target.value})}
                            className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`} />
                        </div>
                        <div className="md:col-span-2">
                          <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Open Hours</label>
                          <input value={salonInfo.openHours} onChange={(e) => setSalonInfo({...salonInfo, openHours: e.target.value})}
                            className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'} mt-1`} />
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Name</p>
                          <p className="font-semibold">{salonInfo.name}</p>
                        </div>
                        <div>
                          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Phone</p>
                          <p className="font-semibold">{salonInfo.phone}</p>
                        </div>
                        <div className="md:col-span-2">
                          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Email</p>
                          <p className="font-semibold">{salonInfo.email}</p>
                        </div>
                        <div className="md:col-span-2">
                          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Address</p>
                          <p className="font-semibold">{salonInfo.address}</p>
                        </div>
                        <div className="md:col-span-2">
                          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Tagline</p>
                          <p className="font-semibold">{salonInfo.tagline}</p>
                        </div>
                        <div className="md:col-span-2">
                          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Hours</p>
                          <p className="font-semibold">{salonInfo.openHours}</p>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className={`${cardClass} rounded-lg p-6 border`}>
                    <h3 className="text-lg font-bold mb-4">📧 Email Notifications</h3>
                    <div className="space-y-3">
                      {['New Booking Confirmations', 'Daily Summary', 'Customer Reviews', 'Special Promotions'].map((item, idx) => (
                        <label key={idx} className="flex items-center gap-3 cursor-pointer">
                          <input type="checkbox" defaultChecked className="w-4 h-4" />
                          <span className="text-sm">{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className={`${cardClass} rounded-lg p-6 border`}>
                    <h3 className="text-lg font-bold mb-4">📱 SMS Notifications</h3>
                    <div className="space-y-3">
                      {['Booking Confirmations', '24-Hour Reminders', 'Cancellation Alerts', 'Special Offers'].map((item, idx) => (
                        <label key={idx} className="flex items-center gap-3 cursor-pointer">
                          <input type="checkbox" defaultChecked className="w-4 h-4" />
                          <span className="text-sm">{item}</span>
                        </label>
                      ))}
                    </div>
                    <p className={`text-xs mt-4 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>💰 SMS charges: ₹1.50 per message</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className={`${cardClass} rounded-lg p-6 border`}>
                    <h3 className="text-lg font-bold mb-4">💳 Payment Settings</h3>
                    <div className="space-y-3">
                      <div>
                        <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Payment Gateway</label>
                        <select className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`}>
                          <option>Razorpay</option>
                          <option>Stripe</option>
                          <option>PayPal</option>
                        </select>
                      </div>
                      <div>
                        <label className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>API Key</label>
                        <input type="password" placeholder="••••••••••" className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`} />
                      </div>
                      <button className={`${accentClass} text-white w-full py-2 rounded-lg font-semibold hover-lift`}>
                        🔗 Connect Payment Gateway
                      </button>
                    </div>
                  </div>

                  <div className={`${cardClass} rounded-lg p-6 border`}>
                    <h3 className="text-lg font-bold mb-4">🤖 AI Features</h3>
                    <div className="space-y-3">
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="text-sm">Smart Service Recommendations</span>
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="text-sm">Automated Appointment Reminders</span>
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="text-sm">Customer Preference Learning</span>
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="text-sm">Booking Optimization</span>
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                      </label>
                    </div>
                  </div>
                </div>

                <div className={`${cardClass} rounded-lg p-6 border bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-slate-800 dark:to-slate-800`}>
                  <h3 className="text-lg font-bold mb-4">ℹ️ System Information</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Version</p>
                      <p className="font-semibold">2.0.0</p>
                    </div>
                    <div>
                      <p className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Last Updated</p>
                      <p className="font-semibold">Today</p>
                    </div>
                    <div>
                      <p className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Storage Used</p>
                      <p className="font-semibold">245 MB</p>
                    </div>
                    <div>
                      <p className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Uptime</p>
                      <p className="font-semibold">99.9%</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
}