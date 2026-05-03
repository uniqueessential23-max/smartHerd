// Mock Data
const state = {
    currentScreen: 'dashboard',
    cows: [
        { id: '105', name: 'Daisy', breed: 'Holstein', age: '4 yrs', status: 'Healthy', production: 28.4, activity: 'High', breeding: 'Pregnant', image: 'assets/cow_105.png' },
        { id: '102', name: 'Bella', breed: 'Jersey', age: '3 yrs', status: 'Healthy', production: 24.2, activity: 'Normal', breeding: 'None', image: 'assets/cow_102.png' },
        { id: '402', name: 'Stray', breed: 'Holstein', age: '5 yrs', status: 'Sick', production: 0, activity: 'Critical', breeding: 'None', image: 'assets/cow_402.png' }
    ],
    alerts: [
        { id: 1, title: 'Cow #402 missing', time: '2m ago', message: 'Exited north boundary pasture. Immediate recovery required.', type: 'Critical', cowId: '402' },
        { id: 2, title: 'Vaccination Due', time: '1h ago', message: 'Herd Section B requires scheduled Bovine Rhinotracheitis dose.', type: 'Warning' }
    ]
};

// Screen Components
const Screens = {
    dashboard: () => `
        <main class="pt-4 pb-28 px-4 max-w-7xl mx-auto space-y-6">
            <!-- Hero Section -->
            <section class="relative rounded-3xl overflow-hidden h-48 md:h-64 shadow-md border border-secondary/10 mb-2">
                <img src="assets/hero.jpg" class="w-full h-full object-cover object-center" alt="SmartHerd Ankole Cattle">
                <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10 flex flex-col justify-end p-6">
                    <h2 class="text-white font-h1 drop-shadow-lg">SmartHerd Management</h2>
                    <p class="text-white/90 font-body-md drop-shadow-md">Monitor and manage your Ankole cattle efficiently.</p>
                </div>
            </section>
            
            <!-- Overview Bento Grid -->
            <section class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div class="bg-surface-container-lowest p-4 rounded-xl border border-secondary/10 shadow-sm flex flex-col justify-between">
                    <span class="font-label-sm text-on-surface-variant">Total Cows</span>
                    <div class="flex items-baseline gap-1 mt-2">
                        <span class="font-h2 text-primary">152</span>
                        <span class="font-label-sm text-primary/60">units</span>
                    </div>
                </div>
                <div class="bg-surface-container-lowest p-4 rounded-xl border border-secondary/10 shadow-sm flex flex-col justify-between">
                    <span class="font-label-sm text-on-surface-variant">Healthy</span>
                    <div class="flex items-baseline gap-1 mt-2">
                        <span class="font-h2 text-primary">145</span>
                        <span class="material-symbols-outlined text-primary text-[16px]" style="font-variation-settings: 'FILL' 1;">check_circle</span>
                    </div>
                </div>
                <div class="bg-error-container p-4 rounded-xl border border-error/10 shadow-sm flex flex-col justify-between">
                    <span class="font-label-sm text-on-error-container">Sick</span>
                    <div class="flex items-baseline gap-1 mt-2">
                        <span class="font-h2 text-error">7</span>
                        <span class="material-symbols-outlined text-error text-[16px]" style="font-variation-settings: 'FILL' 1;">warning</span>
                    </div>
                </div>
                <div class="bg-surface-container-lowest p-4 rounded-xl border border-secondary/10 shadow-sm flex flex-col justify-between">
                    <span class="font-label-sm text-on-surface-variant">Pregnant</span>
                    <div class="flex items-baseline gap-1 mt-2">
                        <span class="font-h2 text-on-secondary-container">12</span>
                        <span class="material-symbols-outlined text-on-secondary-container text-[16px]" style="font-variation-settings: 'FILL' 1;">child_care</span>
                    </div>
                </div>
            </section>
            
            <!-- Health Trend Chart Card -->
            <section class="bg-surface-container-lowest p-6 rounded-xl border border-secondary/10 shadow-sm">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="font-h3 text-on-surface">Health Trend</h3>
                    <div class="flex items-center gap-2 px-3 py-1 bg-surface-container-low rounded-full">
                        <span class="font-label-sm text-on-surface-variant">Last 7 Days</span>
                        <span class="material-symbols-outlined text-[16px]">expand_more</span>
                    </div>
                </div>
                <div class="h-48 w-full relative">
                    <svg class="w-full h-full overflow-visible" preserveaspectratio="none" viewbox="0 0 400 100">
                        <path d="M0,80 Q50,75 100,60 T200,40 T300,30 T400,20" fill="none" stroke="#154212" stroke-width="3"></path>
                        <path class="chart-gradient" d="M0,80 Q50,75 100,60 T200,40 T300,30 T400,20 V100 H0 Z" fill="rgba(21, 66, 18, 0.1)"></path>
                        <circle cx="400" cy="20" fill="#154212" r="4"></circle>
                    </svg>
                    <div class="flex justify-between mt-4 font-label-sm text-on-surface-variant">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </div>
            </section>
            
            <!-- Quick Actions -->
            <section class="space-y-3">
                <h3 class="font-h3 text-on-surface px-1">Quick Actions</h3>
                <div class="grid grid-cols-3 gap-3">
                    <button class="flex flex-col items-center justify-center gap-2 p-4 bg-primary text-on-primary rounded-2xl shadow-md transition-transform active:scale-95 h-32" onclick="location.hash='#add-cow'">
                        <span class="material-symbols-outlined text-3xl">add_circle</span>
                        <span class="font-label-md">Add Cow</span>
                    </button>
                    <button class="flex flex-col items-center justify-center gap-2 p-4 bg-surface-container-highest text-primary rounded-2xl border border-primary/10 transition-transform active:scale-95 h-32" onclick="location.hash='#alerts'">
                        <span class="material-symbols-outlined text-3xl">medical_services</span>
                        <span class="font-label-md text-center">Log Health</span>
                    </button>
                    <button class="flex flex-col items-center justify-center gap-2 p-4 bg-surface-container-highest text-primary rounded-2xl border border-primary/10 transition-transform active:scale-95 h-32" onclick="location.hash='#map'">
                        <span class="material-symbols-outlined text-3xl">location_on</span>
                        <span class="font-label-md text-center">Track Map</span>
                    </button>
                </div>
            </section>
            
            <!-- Recent Alerts -->
            <section class="space-y-3">
                <div class="flex justify-between items-center px-1">
                    <h3 class="font-h3 text-on-surface">Recent Alerts</h3>
                    <span class="font-label-md text-primary">View All</span>
                </div>
                <div class="space-y-3">
                    ${state.alerts.map(alert => `
                        <div class="bg-surface-container-lowest p-4 rounded-xl border-l-4 ${alert.type === 'Critical' ? 'border-l-error' : 'border-l-secondary'} border border-secondary/10 shadow-sm flex items-start gap-4">
                            <div class="w-12 h-12 ${alert.type === 'Critical' ? 'bg-error-container' : 'bg-secondary-fixed'} rounded-lg flex items-center justify-center flex-shrink-0">
                                <span class="material-symbols-outlined ${alert.type === 'Critical' ? 'text-error' : 'text-on-secondary-container'}">${alert.type === 'Critical' ? 'fence' : 'vaccines'}</span>
                            </div>
                            <div class="flex-grow">
                                <div class="flex justify-between items-start">
                                    <h4 class="font-body-md font-semibold text-on-surface">${alert.title}</h4>
                                    <span class="font-label-sm text-on-surface-variant">${alert.time}</span>
                                </div>
                                <p class="font-body-md text-on-surface-variant mt-1">${alert.message}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>
        </main>
        <!-- Floating Action Button -->
        <button class="fixed right-6 bottom-24 w-14 h-14 bg-primary text-on-primary rounded-full shadow-xl flex items-center justify-center z-50 transition-transform hover:scale-110 active:scale-90" onclick="location.hash='#add-cow'">
            <span class="material-symbols-outlined text-3xl">add</span>
        </button>
    `,
    herd: () => `
        <main class="max-w-4xl mx-auto px-4 py-6 space-y-6">
            <header class="flex justify-between items-center mb-4">
                <h2 class="font-h2 text-primary">Your Herd</h2>
                <button class="bg-primary text-on-primary px-4 py-2 rounded-xl font-label-md flex items-center gap-2" onclick="location.hash='#add-cow'">
                    <span class="material-symbols-outlined">add</span> Add Cow
                </button>
            </header>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${state.cows.map(cow => `
                    <div class="bg-surface-container-lowest p-4 rounded-3xl border border-secondary/10 shadow-sm flex gap-4 cursor-pointer active:scale-[0.98] transition-transform" onclick="location.hash='#cow/${cow.id}'">
                        <div class="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                            <img src="${cow.image}" class="w-full h-full object-cover">
                        </div>
                        <div class="flex-grow flex flex-col justify-between">
                            <div>
                                <div class="flex justify-between">
                                    <h3 class="font-h3 text-primary">${cow.name}</h3>
                                    <span class="font-label-sm text-on-surface-variant">#${cow.id}</span>
                                </div>
                                <p class="font-label-sm text-on-surface-variant">${cow.breed} • ${cow.age}</p>
                            </div>
                            <div class="flex gap-2">
                                <span class="bg-primary/10 text-primary px-2 py-0.5 rounded font-label-sm">${cow.status}</span>
                                ${cow.breeding === 'Pregnant' ? `<span class="bg-secondary/10 text-secondary px-2 py-0.5 rounded font-label-sm">Pregnant</span>` : ''}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </main>
    `,
    'cow-profile': (id) => {
        const cow = state.cows.find(c => c.id === id) || state.cows[0];
        return `
            <main class="max-w-4xl mx-auto px-4 py-6 space-y-6">
                <!-- Hero Section -->
                <section class="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    <div class="md:col-span-5 rounded-3xl overflow-hidden shadow-sm border border-secondary/10 relative">
                        <img class="w-full aspect-square object-cover" src="${cow.image}"/>
                        <div class="absolute top-4 right-4 bg-primary text-on-primary px-4 py-1 rounded-full font-label-md shadow-lg">#${cow.id}</div>
                    </div>
                    <div class="md:col-span-7 space-y-4">
                        <div class="flex justify-between items-start">
                            <div>
                                <h2 class="font-h1 text-primary">${cow.name}</h2>
                                <p class="font-body-lg text-on-surface-variant">${cow.breed} • ${cow.age}</p>
                            </div>
                            <div class="bg-primary-container text-on-primary-container px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm">
                                <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: 'FILL' 1;">check_circle</span>
                                <span class="font-label-md">${cow.status}</span>
                            </div>
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div class="bg-surface-container-low p-4 rounded-2xl border border-outline-variant/30">
                                <div class="flex items-center gap-2 text-on-surface-variant mb-1">
                                    <span class="material-symbols-outlined text-[20px]">pregnant_woman</span>
                                    <span class="font-label-sm uppercase tracking-wider">Breeding</span>
                                </div>
                                <p class="font-h3 text-secondary">${cow.breeding}</p>
                            </div>
                            <div class="bg-surface-container-low p-4 rounded-2xl border border-outline-variant/30">
                                <div class="flex items-center gap-2 text-on-surface-variant mb-1">
                                    <span class="material-symbols-outlined text-[20px]">monitoring</span>
                                    <span class="font-label-sm uppercase tracking-wider">Activity</span>
                                </div>
                                <p class="font-h3 text-primary">${cow.activity}</p>
                            </div>
                        </div>
                    </div>
                </section>
                
                <!-- Production Chart -->
                <section class="bg-surface-container-lowest p-6 rounded-3xl border border-secondary/10 shadow-sm">
                    <div class="flex justify-between items-end mb-6">
                        <div>
                            <h3 class="font-h2 text-primary">Milk Production</h3>
                            <p class="font-label-sm text-on-surface-variant">Daily yield (liters) - Last 7 Days</p>
                        </div>
                        <div class="text-right">
                            <p class="font-h1 text-primary">${cow.production}</p>
                            <p class="font-label-sm uppercase">Avg Liters/Day</p>
                        </div>
                    </div>
                    <div class="flex items-end justify-between h-40 gap-2 px-2">
                        ${[75, 85, 60, 95, 80, 70, 88].map(h => `<div class="flex-1 bg-surface-container rounded-t-lg hover:bg-primary-container transition-all" style="height: ${h}%"></div>`).join('')}
                    </div>
                </section>
                
                <!-- Actions -->
                <div class="space-y-4">
                    <button class="w-full bg-primary text-on-primary h-14 rounded-2xl font-label-md flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
                        <span class="material-symbols-outlined">edit</span> Update Health Record
                    </button>
                    <button class="w-full border-2 border-secondary text-secondary h-14 rounded-2xl font-label-md flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
                        <span class="material-symbols-outlined">move_group</span> Log Herd Movement
                    </button>
                </div>
            </main>
        `;
    },
    'add-cow': () => `
        <main class="max-w-2xl mx-auto px-4 py-6 space-y-6">
            <header class="mb-6">
                <h2 class="font-h2 text-primary">Register New Cow</h2>
                <p class="text-on-surface-variant font-body-md mt-1">Enter the details of the new addition to your herd.</p>
            </header>
            <form class="space-y-4 bg-white p-6 rounded-3xl border border-secondary/10 shadow-sm" onsubmit="event.preventDefault(); alert('New cow registered successfully!'); location.hash='#herd';">
                <div>
                    <label class="block font-label-md text-on-surface mb-2">Cow ID (Ear Tag)</label>
                    <input type="text" required class="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary" placeholder="e.g. 501">
                </div>
                <div>
                    <label class="block font-label-md text-on-surface mb-2">Name</label>
                    <input type="text" required class="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary" placeholder="e.g. Bessie">
                </div>
                <div>
                    <label class="block font-label-md text-on-surface mb-2">Breed</label>
                    <select class="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary">
                        <option>Holstein</option>
                        <option>Jersey</option>
                        <option>Guernsey</option>
                        <option>Angus</option>
                    </select>
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block font-label-md text-on-surface mb-2">Age</label>
                        <input type="text" required class="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary" placeholder="e.g. 2 yrs">
                    </div>
                    <div>
                        <label class="block font-label-md text-on-surface mb-2">Status</label>
                        <select class="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary">
                            <option>Healthy</option>
                            <option>Sick</option>
                            <option>Observation</option>
                        </select>
                    </div>
                </div>
                <div class="pt-6 flex gap-3">
                    <button type="button" class="flex-1 bg-surface-container-high text-on-surface py-4 rounded-xl font-label-md transition-transform active:scale-95" onclick="location.hash='#herd'">Cancel</button>
                    <button type="submit" class="flex-1 bg-primary text-on-primary py-4 rounded-xl font-label-md transition-transform active:scale-95">Save Cow</button>
                </div>
            </form>
        </main>
    `,
    map: () => `
        <main class="map-container w-full bg-surface-container relative">
            <div class="absolute inset-0 z-0">
                <img class="w-full h-full object-cover opacity-40 mix-blend-multiply" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVSGShM7Bd383HYM92lgpJrySwTT4hgnOOe83pM_zl0w6qFJNY4AzlWgnXKfLKGaJT4VYXqAu9EexF7D07aWdHRi0OX0Bb0BUmQBLPq6H0aVTTvSPbn1-n6B5T3wCr4M6wYcjezadeDjMoKpBo1VAyXy5aGTXwAt4HDClXIpnFs-TR7oniqbviS2kq3-yKwzX8zAX9vokOWxiTTisS5r47A0-m_lFxvF_nZpbTX8FEZwRuERAH7ptktxnF6tzU0khh3md1rhjz7pI"/>
                <svg class="absolute inset-0 w-full h-full pointer-events-none" preserveaspectratio="xMidYMid slice" viewbox="0 0 1000 1000">
                    <path class="virtual-fence" d="M200,200 L800,150 L900,600 L400,850 L100,600 Z" fill="rgba(21, 66, 18, 0.05)" stroke="#154212" stroke-width="3"></path>
                    <g class="pointer-events-auto cursor-pointer"><circle cx="350" cy="400" fill="#154212" r="12"></circle></g>
                    <g class="pointer-events-auto cursor-pointer"><circle cx="500" cy="300" fill="#154212" r="12"></circle></g>
                    <g class="pointer-events-auto cursor-pointer"><circle cx="600" cy="500" fill="#154212" r="12"></circle></g>
                    <g class="pointer-events-auto cursor-pointer">
                        <circle class="animate-pulse" cx="920" cy="750" fill="#ba1a1a" r="16"></circle>
                        <circle class="animate-ping opacity-50" cx="920" cy="750" fill="none" r="24" stroke="#ba1a1a" stroke-width="2"></circle>
                    </g>
                </svg>
            </div>
            
            <div class="absolute top-4 left-4 right-4 z-10 md:hidden">
                <div class="glass-overlay shadow-lg rounded-full flex items-center px-4 py-3 border border-outline-variant/30">
                    <span class="material-symbols-outlined text-primary mr-3">search</span>
                    <input class="bg-transparent border-none focus:ring-0 w-full" placeholder="Find by ID..." type="text"/>
                </div>
            </div>
            
            <div class="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-10">
                <button class="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-primary active:scale-95 transition-transform" onclick="alert('Zooming in map...')"><span class="material-symbols-outlined">add</span></button>
                <button class="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-primary active:scale-95 transition-transform" onclick="alert('Zooming out map...')"><span class="material-symbols-outlined">remove</span></button>
                <button class="w-12 h-12 bg-white rounded-xl shadow-md mt-4 flex items-center justify-center text-primary active:scale-95 transition-transform" onclick="alert('Centering map on your current GPS location...')"><span class="material-symbols-outlined">my_location</span></button>
            </div>
            
            <div class="absolute bottom-6 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl z-20">
                <div class="bg-white rounded-2xl shadow-xl border border-error/20 p-5 flex flex-col md:flex-row items-center gap-5">
                    <div class="w-16 h-16 bg-error-container rounded-full flex items-center justify-center flex-shrink-0">
                        <span class="material-symbols-outlined text-error text-3xl" style="font-variation-settings: 'FILL' 1;">warning</span>
                    </div>
                    <div class="flex-1 text-center md:text-left">
                        <h3 class="font-h3 text-on-surface">Cow #402 is 100m outside boundary</h3>
                        <p class="text-body-md text-on-surface-variant">North-East Ridge Sector B</p>
                    </div>
                    <button class="bg-primary text-white font-label-md px-6 py-3 rounded-xl shadow-md transition-transform active:scale-95" onclick="alert('Tracking Cow #402 initiated. GPS coordinates updating...')">Track Now</button>
                </div>
            </div>
        </main>
    `,
    alerts: () => `
        <main class="pt-4 pb-28 px-4 max-w-2xl mx-auto space-y-6">
            <section class="relative overflow-hidden bg-primary-container rounded-xl p-6 text-on-primary-container shadow-sm">
                <div class="relative z-10 flex items-start gap-4">
                    <div class="bg-primary p-3 rounded-full"><span class="material-symbols-outlined text-white">clinical_notes</span></div>
                    <div>
                        <h2 class="font-h3 mb-1">AI Health Intelligence</h2>
                        <p class="font-body-md opacity-90">Early signs detected in Herd Section B</p>
                    </div>
                </div>
                <div class="ai-hero-blur"></div>
            </section>
            
            <section class="bg-white rounded-xl border border-secondary/10 shadow-sm p-6">
                <div class="flex items-center gap-2 mb-6">
                    <span class="material-symbols-outlined text-primary">edit_note</span>
                    <h3 class="font-h3">Log Health Symptoms</h3>
                </div>
                <form class="space-y-4">
                    <select class="w-full bg-surface-container-low border-none rounded-lg p-4">
                        <option>Select Cow ID...</option>
                        ${state.cows.map(c => `<option>${c.id} (${c.name})</option>`).join('')}
                    </select>
                    <div class="grid grid-cols-1 gap-2">
                        ${['Cough', 'Fever', 'Low Appetite'].map(s => `
                            <label class="flex items-center p-4 rounded-lg bg-surface-container-low cursor-pointer">
                                <input type="checkbox" class="w-6 h-6 rounded border-outline-variant text-primary focus:ring-primary"/>
                                <span class="ml-4 font-body-md">${s}</span>
                            </label>
                        `).join('')}
                    </div>
                    <button class="w-full h-14 bg-primary text-on-primary font-label-md rounded-xl active:scale-95 transition-transform">Submit Log</button>
                </form>
            </section>
            
            <section class="pt-4">
                <a class="flex items-center justify-center gap-3 w-full h-[72px] bg-white border-2 border-secondary rounded-2xl text-secondary font-h3 active:scale-95 transition-all shadow-md" href="tel:5550123">
                    <span class="material-symbols-outlined">call</span> Call Local Vet
                </a>
            </section>
        </main>
    `,
    profile: () => `
        <main class="max-w-4xl mx-auto px-4 py-6 space-y-6">
            <div class="flex flex-col items-center py-8">
                <div class="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/20 mb-4 shadow-lg">
                    <img src="assets/manager.jpg" class="w-full h-full object-cover">
                </div>
                <h2 class="font-h1 text-primary">Thon Isaiah</h2>
                <p class="text-on-surface-variant font-body-lg">Senior Herd Manager</p>
            </div>
            <div class="bg-white rounded-2xl border border-secondary/10 overflow-hidden shadow-sm">
                ${['Farm Settings', 'Notification Preferences', 'Connected Devices', 'Help & Support'].map((item, i) => `
                    <div class="p-4 flex items-center justify-between hover:bg-surface-container-low cursor-pointer transition-colors ${i < 3 ? 'border-b border-stone-100' : ''}" onclick="alert('Opening ${item} panel...')">
                        <span class="font-label-md">${item}</span>
                        <span class="material-symbols-outlined text-outline-variant">chevron_right</span>
                    </div>
                `).join('')}
            </div>
            <button class="w-full py-4 text-error font-label-md rounded-2xl border-2 border-error/20 active:scale-95 transition-transform mt-4" onclick="if(confirm('Are you sure you want to sign out?')) { location.hash='#dashboard'; alert('Signed out successfully.'); }">Sign Out</button>
        </main>
    `
};

// Router
function router() {
    const content = document.getElementById('screen-content');
    const hash = location.hash.slice(1) || 'dashboard';
    
    // Add fade out
    content.classList.remove('fade-in');
    content.classList.add('fade-out');
    
    setTimeout(() => {
        let screenHtml = '';
        
        if (hash.startsWith('cow/')) {
            const id = hash.split('/')[1];
            screenHtml = Screens['cow-profile'](id);
            updateHeader('Cow Profile', true);
        } else {
            screenHtml = (Screens[hash] || Screens.dashboard)();
            updateHeader(hash.charAt(0).toUpperCase() + hash.slice(1));
        }
        
        content.innerHTML = screenHtml;
        content.classList.remove('fade-out');
        content.classList.add('fade-in');
        
        updateNav(hash.startsWith('cow/') ? 'herd' : hash);
        window.scrollTo(0, 0);
    }, 150);
}

function updateHeader(title, showBack = false) {
    const header = document.getElementById('main-header');
    const h1 = header.querySelector('h1');
    const menuBtn = document.getElementById('menu-btn');
    
    h1.textContent = title === 'Dashboard' ? 'SmartHerd' : title;
    
    if (showBack) {
        menuBtn.textContent = 'arrow_back';
        menuBtn.onclick = () => location.hash = '#herd';
    } else {
        menuBtn.textContent = 'menu';
        menuBtn.onclick = null;
    }
}

function updateNav(screen) {
    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.dataset.screen === screen) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Initial Load
window.addEventListener('hashchange', router);
window.addEventListener('load', () => {
    router();
    // Simulate alert
    setTimeout(() => {
        document.getElementById('alert-dot').classList.remove('hidden');
    }, 2000);
});
