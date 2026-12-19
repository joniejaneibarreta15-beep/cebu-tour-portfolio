// Profile Card Photos
const profilePhotos = [
  "images/your_pic.jpg",
  "images/your_pic_2.jpg",
  "images/your_pic_3.jpg",
];
let profileIndex = 0;

function changeProfilePhoto(step) {
  profileIndex = (profileIndex + step + profilePhotos.length) % profilePhotos.length;
  const filename = profilePhotos[profileIndex];
  const img = document.getElementById("profile-img");

  img.src = filename;
  img.onerror = function () {
    this.src = `https://placehold.co/600x450/0f172a/f59e0b?text=Insert+Photo%0A${encodeURIComponent(filename)}`;
  };
  document.getElementById("profile-filename").innerHTML =
    `<i class="fa-solid fa-camera text-amber-400 mr-1.5"></i>${filename}`;
  document.getElementById("profile-counter").textContent =
    `${profileIndex + 1} / ${profilePhotos.length}`;
}
// Scattered background photos for the itinerary section
const itineraryBgPhotos = [
  // Left Side
  { src: "images/dump_1.jpg",  top: "2%",  left: "1%",  tilt: -8, size: "360px" },
  { src: "images/dump_9.jpg",  top: "15%", left: "8%",  tilt: 6,  size: "300px" },
  { src: "images/dump_3.jpg",  top: "28%", left: "2%",  tilt: 5,  size: "260px" },
  { src: "images/dump_14.jpg", top: "41%", left: "9%",  tilt: -5, size: "300px" },
  { src: "images/dump_11.jpg", top: "54%", left: "1%",  tilt: -4, size: "360px" },
  { src: "images/dump_5.jpg",  top: "67%", left: "8%",  tilt: -9, size: "300px" },
  { src: "images/dump_8.jpg",  top: "80%", left: "2%",  tilt: 6,  size: "260px" },
  { src: "images/dump_13.jpg", top: "91%", left: "10%", tilt: -3, size: "260px" },

  // Right Side
  { src: "images/dump_15.jpg", top: "5%",  left: "73%", tilt: 7,  size: "300px" },
  { src: "images/dump_2.jpg",  top: "18%", left: "69%", tilt: -6, size: "300px" },
  { src: "images/dump_10.jpg", top: "31%", left: "76%", tilt: 5,  size: "260px" },
  { src: "images/dump_4.jpg",  top: "44%", left: "70%", tilt: -7, size: "360px" },
  { src: "images/dump_12.jpg", top: "57%", left: "76%", tilt: 6,  size: "300px" },
  { src: "images/dump_6.jpg",  top: "70%", left: "69%", tilt: -8, size: "360px" },
  { src: "images/dump_16.jpg", top: "83%", left: "75%", tilt: 4,  size: "260px" },
  { src: "images/dump_7.jpg",  top: "92%", left: "68%", tilt: -5, size: "340px" },
];

function renderItineraryBgDump() {
  const layer = document.getElementById("itinerary-bg-dump");
  if (!layer) return;

  layer.innerHTML = itineraryBgPhotos
    .map(
      (p) => `
        <img
          src="${p.src}"
          alt=""
          class="bg-dump-photo"
          style="top: ${p.top}; left: ${p.left}; --tilt: ${p.tilt}deg; ${p.size || '300px'};"
          onerror="this.style.display='none';"
        />
      `
    )
    .join("");
}
// Complete Bus C 3-Day Itinerary Data
const itineraryData = [
  // DAY 1
  {
    day: 1,
    time: "4:00 AM",
    title: "Assembly at Davao Airport",
    desc: "Gathering of first batch IT students for flight check-in.",
    icon: "fa-users",
    type: "logistics",
  },
  {
    day: 1,
    time: "5:00 AM – 6:30 AM",
    title: "Flight DVO → CEB (Philippine Airlines)",
    desc: "ETD Davao to Mactan-Cebu Int'l Airport. Jollibee Breakfast Packed Super Meal served in Cebu.",
    icon: "fa-plane-departure",
    type: "flight",
  },
  {
    day: 1,
    time: "SIDE TRIP · DAY 1",
    title: "Mactan Shrine",
    desc: "First heritage side trip right after landing in Cebu! Celebrating Lapu-Lapu and Philippine history.",
    icon: "fa-monument",
    type: "sidetrip",
    photos: ["images/side_trip_mactan_shrine.jpg", "images/side_trip_mactan_shrine_2.jpg", "images/side_trip_mactan_shrine_3.jpg"],
  },
  {
    day: 1,
    time: "10:00 AM",
    title: "Mariosoft Solutions Inc.",
    desc: "Company visit at Osmeña Street, Lapu-Lapu City. Software development & IT industry briefing.",
    icon: "fa-laptop-code",
    type: "company",
  },
  {
    day: 1,
    time: "11:30 AM",
    title: "Lunch at Somac Korean Restaurant",
    desc: "Authentic Korean buffet lunch at SM Seaside Cebu.",
    icon: "fa-utensils",
    type: "meal",
  },
  {
    day: 1,
    time: "2:00 PM",
    title: "Cubeworks Technology Consulting and Solutions, Inc.",
    desc: "Company visit at Jasmin Street, Cebu City. Technology consulting and enterprise IT solutions.",
    icon: "fa-cubes",
    type: "company",
  },
  {
    day: 1,
    time: "4:00 PM",
    title: "Check-in at Bai Hotel Cebu",
    desc: 'Rest, hotel check-in, and Dinner.',
    icon: "fa-hotel",
    type: "hotel",
  },

  // DAY 2
  {
    day: 2,
    time: "6:00 AM",
    title: "Breakfast Buffet at Cafe Bai",
    desc: "Fueling up for Day 2 inside Bai Hotel Cebu.",
    icon: "fa-mug-hot",
    type: "meal",
  },
  {
    day: 2,
    time: "9:00 AM",
    title: "Rivan IT Cebu",
    desc: "Hands-on tech visit at V. Rama Avenue, Cebu City. Networking & IT infrastructure insights.",
    icon: "fa-network-wired",
    type: "company",
  },
  {
    day: 2,
    time: "11:00 AM",
    title: "Lunch Buffet at Buffet 101",
    desc: "International cuisine lunch buffet experience.",
    icon: "fa-utensils",
    type: "meal",
  },
  {
    day: 2,
    time: "2:00 PM",
    title: "Mata Technologies Inc.",
    desc: "Industry visit at General Maxilom Avenue, Cebu City. Digital media, VR & mapping technologies.",
    icon: "fa-vr-cardboard",
    type: "company",
  },
  {
    day: 2,
    time: "6:30 PM · SIDE TRIP",
    title: "Anjo World Theme Park with Snow World",
    desc: 'Unlimited rides, chilly Snow World fun, and Dinner.',
    icon: "fa-snowflake",
    type: "sidetrip",
    photos: ["images/side_trip_anjo_world.jpg", "images/side_trip_anjo_world_2.jpg", "images/side_trip_anjo_world_3.jpg"],
  },
  {
    day: 2,
    time: "9:00 PM",
    title: "Back to Bai Hotel Cebu",
    desc: "Return to hotel and free time to relax with classmates.",
    icon: "fa-hotel",
    type: "hotel",
  },

  // DAY 3
  {
    day: 3,
    time: "6:00 AM",
    title: "Breakfast Buffet & Check-out Bai Hotel",
    desc: "Final morning buffet and baggage check-out at Bai Hotel Cebu.",
    icon: "fa-suitcase-rolling",
    type: "hotel",
  },
  {
    day: 3,
    time: "9:00 AM",
    title: "Sansan Global Development Center, Inc.",
    desc: "Company visit at Archbishop Reyes Ave., Lahug, Cebu City.",
    icon: "fa-globe",
    type: "company",
  },
  {
    day: 3,
    time: "BEFORE LUNCH · SIDE TRIP",
    title: "The Sto. Niño Church Parish",
    desc: "Third side trip in Cebu City before lunch — a moment of reflection, prayer, and heritage.",
    icon: "fa-church",
    type: "sidetrip",
    photos: ["images/side_trip_sto_nino.jpg", "images/side_trip_sto_nino_2.jpg", "images/side_trip_sto_nino_3.jpg"],
  },
  {
    day: 3,
    time: "11:00 AM",
    title: "Lunch Buffet at Viking's SM City",
    desc: "Luxury eat-all-you-can buffet lunch at SM City Cebu.",
    icon: "fa-utensils",
    type: "meal",
  },
  {
    day: 3,
    time: "2:00 PM",
    title: "PAGASA Visayas Planetarium",
    desc: "Educational visit at Airport Road, Lapu-Lapu City. Astronomy & weather science.",
    icon: "fa-star",
    type: "company",
  },
  {
    day: 3,
    time: "3:30 PM",
    title: "Proceed to Mactan Airport",
    desc: 'Departure prep and Dinner.',
    icon: "fa-bus",
    type: "logistics",
  },
  {
    day: 3,
    time: "9:45 PM – 11:00 PM",
    title: "Flight CEB → DVO (Philippine Airlines)",
    desc: "ETD Mactan-Cebu back home to Davao International Airport. End of tour!",
    icon: "fa-plane-arrival",
    type: "flight",
  },
];

// 6 Visited Companies / Institutions Showcase Data
const companiesData = [
  {
    name: "MARIOSOFT SOLUTIONS INC.",
    day: "Day 1 · Nov 25",
    time: "10:00 AM",
    location: "Osmeña Street, Lapu-Lapu City",
    photos: [
      "images/mariosoft_solutions.jpg",
      "images/mariosoft_solutions_2.jpg",
      "images/mariosoft_solutions_3.jpg",
    ],
    tag: "SOFTWARE DEV",
    desc: "During my visit to Mariosoft Solution Inc., I learned that technology plays an important role in solving problems and improving the way people work. I realized that working in the IT industry requires technical knowledge, creativity, and patience. I also learned that I must continue to improve my programming skills and stay updated with new technologies. This visit helped me understand that becoming an IT professional requires continuous learning and the ability to adapt to changes.",
  },
  {
    name: "CUBEWORKS TECHNOLOGY CONSULTING AND SOLUTIONS, INC.",
    day: "Day 1 · Nov 25",
    time: "2:00 PM",
    location: "Jasmin Street, Cebu City",
    photos: [
      "images/cubeworks_tech.jpg",
      "images/cubeworks_tech_2.jpg",
      "images/cubeworks_tech_3.jpg",
    ],
    tag: "IT CONSULTING",
    desc: "During my visit to Cubeworks Technology Consulting and Solutions Inc., I learned that teamwork, communication, and problem-solving are important in the technology industry. I realized that developing a system or providing IT solutions is not only about writing code. It also requires understanding the needs of clients and working with other people to achieve a common goal. This company visit reminded me that I should develop both my technical and communication skills because they are important for my future career. It was my third-best company visit because it gave me a better understanding of how IT professionals work together in a real company.",
  },
  {
    name: "RIVAN IT CEBU",
    day: "Day 2 · Nov 26",
    time: "9:00 AM",
    location: "V. Rama Avenue, Cebu City",
    photos: [
      "images/rivan_it_cebu.jpg",
      "images/rivan_it_cebu_2.jpg",
      "images/rivan_it_cebu_3.jpg",
    ],
    tag: "NETWORKING",
    desc: "Rivan IT Cebu was my first and most memorable company visit because the discussion focused on career development and personal growth. One of the most important lessons I learned is that what I am today does not define what I will become in the future. My current skills, knowledge, and situation do not limit my future opportunities. I realized that I still have time to explore, learn, and discover what I truly want to become. Despite not being good at my Networking subject, the teaching style made me excited and eager to explore more, especially when they showed us how to connect a broken fiber-optic cable. This visit inspired me to believe in myself, work hard for my goals, and remember that my future career is something I can build through my decisions and actions.",
  },
  {
    name: "MATA TECHNOLOGIES INC.",
    day: "Day 2 · Nov 26",
    time: "2:00 PM",
    location: "General Maxilom Avenue, Cebu City",
    photos: [
      "images/mata_technologies.jpg",
      "images/mata_technologies_2.jpg",
      "images/mata_technologies_3.jpg",
    ],
    tag: "VR & 360 TECH",
    desc: "During my visit to Mata Technologies Inc., I learned that the IT industry requires people who are willing to learn, adjust, and face new challenges. I realized that technology continues to change, so I must not depend only on the knowledge I gain inside the classroom. I need to practice my skills and gain experience outside my academic activities. I also learned that being a successful IT professional requires responsibility, dedication, and a positive attitude toward learning. This visit encouraged me to prepare myself for the real working environment.",
  },
  {
    name: "SANSAN GLOBAL DEVELOPMENT CENTER, INC.",
    day: "Day 3 · Nov 27",
    time: "9:00 AM",
    location: "Archbishop Reyes Ave., Lahug, Cebu City",
    photos: [
      "images/sansan_global.jpg",
      "images/sansan_global_2.jpg",
      "images/sansan_global_3.jpg",
    ],
    tag: "GLOBAL R&D",
    desc: "Sansan Global Development Center, Inc. was my second-best company visit because I was impressed by its working environment and its work culture adapted from Japan. I learned that discipline, respect, teamwork, and responsibility are important values in the workplace. I also realized that a positive working environment can motivate employees to perform better and become more productive. Another thing that caught my attention was the company's incentives and employee benefits. It made me realize that choosing a company is not only about salary. I should also consider employee welfare, career growth, work environment, and opportunities. This visit helped me understand the importance of finding a workplace where I can grow professionally while maintaining a good quality of life.",
  },
  {
    name: "PAGASA VISAYAS PLANETARIUM",
    day: "Day 3 · Nov 27",
    time: "2:00 PM",
    location: "Airport Road, Lapu-Lapu City",
    photos: [
      "images/pagasa_planetarium.jpg",
      "images/pagasa_planetarium_2.jpg",
      "images/pagasa_planetarium_3.jpg",
    ],
    tag: "SCIENCE & DATA",
    desc: "During my visit to PAGASA Visayas Planetarium, I learned more about space, astronomy, weather, and the importance of science in understanding our world. I realized that technology and scientific research help people observe, study, and understand natural events. I also learned that science is not limited to computers and programming. It covers many fields that contribute to society and people's daily lives. This visit reminded me to stay curious and open-minded because learning can happen in different places and through different experiences. It also helped me appreciate how science and technology work together to provide knowledge and useful information to people.",
  },
];

// Badge styles per timeline item type
function getTypeBadge(type) {
  const map = {
    flight: { bg: "bg-sky-600 text-white", label: "FLIGHT", border: "border-sky-300" },
    sidetrip: { bg: "bg-amber-500 text-slate-950", label: "SIDE TRIP", border: "border-amber-400" },
    company: { bg: "bg-emerald-600 text-white", label: "COMPANY VISIT", border: "border-emerald-300" },
    meal: { bg: "bg-rose-500 text-white", label: "DINING", border: "border-rose-200" },
    hotel: { bg: "bg-indigo-600 text-white", label: "HOTEL", border: "border-indigo-200" },
    logistics: { bg: "bg-slate-700 text-white", label: "ASSEMBLY", border: "border-slate-300" },
  };
  return map[type] || map.logistics;
}

// Tracks the current photo index for each side trip & company card
const sideTripIndices = {};
const companyCardIndices = {};
let activeModalCompany = 0;
let activeModalPhotoIndex = 0;

function slideSideTrip(event, itemIdx, step) {
  event.stopPropagation();
  const photos = itineraryData[itemIdx].photos;
  const current = sideTripIndices[itemIdx] || 0;
  const next = (current + step + photos.length) % photos.length;
  sideTripIndices[itemIdx] = next;

  const filename = photos[next];
  const img = document.getElementById(`sidetrip-img-${itemIdx}`);
  img.src = filename;
  img.onerror = function () {
    this.src = `https://placehold.co/600x340/f59e0b/0f172a?text=Side+Trip+Photo%0A${encodeURIComponent(filename)}`;
  };
  document.getElementById(`sidetrip-label-${itemIdx}`).innerHTML =
    `<i class="fa-solid fa-camera mr-1"></i>${filename}`;
  document.getElementById(`sidetrip-counter-${itemIdx}`).textContent =
    `${next + 1} / ${photos.length}`;
}

function slideCompanyCard(event, compIdx, step) {
  event.stopPropagation();
  const photos = companiesData[compIdx].photos;
  const current = companyCardIndices[compIdx] || 0;
  const next = (current + step + photos.length) % photos.length;
  companyCardIndices[compIdx] = next;

  const filename = photos[next];
  const img = document.getElementById(`company-img-${compIdx}`);
  img.src = filename;
  img.onerror = function () {
    this.src = `https://placehold.co/600x375/0f172a/38bdf8?text=${encodeURIComponent(filename)}`;
  };
  document.getElementById(`company-label-${compIdx}`).innerHTML =
    `<i class="fa-solid fa-camera mr-1"></i>${filename}`;
  document.getElementById(`company-counter-${compIdx}`).textContent =
    `${next + 1} / ${photos.length}`;
}

function renderTimeline(filterDay = "all") {
  const container = document.getElementById("timeline-items");
  const filtered =
    filterDay === "all"
      ? itineraryData.map((item, origIdx) => ({ item, origIdx }))
      : itineraryData
          .map((item, origIdx) => ({ item, origIdx }))
          .filter(({ item }) => String(item.day) === String(filterDay));

  container.innerHTML = filtered
    .map(({ item, origIdx }, idx) => {
      const badge = getTypeBadge(item.type);
      const isRight = idx % 2 === 1;
      const hasPhotos = item.photos && item.photos.length > 0;
      const showArrows = hasPhotos && item.photos.length > 1;
      const currentIdx = sideTripIndices[origIdx] || 0;

      const sideTripPhotoHtml = hasPhotos
        ? `
          <div class="mt-3 relative rounded-xl overflow-hidden border-2 border-dashed border-amber-400 bg-slate-100 aspect-[16/9]">
            <img
              id="sidetrip-img-${origIdx}"
              src="${item.photos[currentIdx]}"
              alt="${item.title}"
              class="w-full h-full object-cover"
              onerror="this.src='https://placehold.co/600x340/f59e0b/0f172a?text=Side+Trip+Photo%0A${encodeURIComponent(item.photos[currentIdx])}';"
            />
            ${
              showArrows
                ? `
              <button type="button" onclick="slideSideTrip(event, ${origIdx}, -1)" aria-label="Previous photo" class="carousel-arrow left-2">
                <i class="fa-solid fa-chevron-left"></i>
              </button>
              <button type="button" onclick="slideSideTrip(event, ${origIdx}, 1)" aria-label="Next photo" class="carousel-arrow right-2">
                <i class="fa-solid fa-chevron-right"></i>
              </button>
              <span id="sidetrip-counter-${origIdx}" class="carousel-counter top-2 right-2">${currentIdx + 1} / ${item.photos.length}</span>
            `
                : ""
            }
            <span id="sidetrip-label-${origIdx}" class="absolute bottom-2 left-2 photo-placeholder-badge text-amber-300 font-mono text-[10px] px-2.5 py-1 rounded-lg">
              <i class="fa-solid fa-camera mr-1"></i>${item.photos[currentIdx]}
            </span>
          </div>
        `
        : "";

      return `
        <div class="relative grid md:grid-cols-2 gap-4 items-center animate-fade-up pl-12 md:pl-0">
          <div class="absolute left-5 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full ${badge.bg} border-4 border-slate-50 shadow-md flex items-center justify-center z-10 text-xs">
            <i class="fa-solid ${item.icon}"></i>
          </div>

          <div class="${isRight ? "md:col-start-2 md:pl-10" : "md:col-start-1 md:pr-10 md:text-right"}">
            <div class="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl border ${badge.border} transition">
              <div class="flex flex-wrap items-center gap-2 mb-2 ${isRight ? "" : "md:justify-end"}">
                <span class="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${badge.bg}">${badge.label}</span>
                <span class="font-mono text-xs text-slate-500 font-semibold">DAY ${item.day} · ${item.time}</span>
              </div>
              <h3 class="font-display font-bold text-lg text-slate-900">${item.title}</h3>
              <p class="text-sm text-slate-600 mt-1 leading-relaxed">${item.desc}</p>
              ${sideTripPhotoHtml}
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderCompanies() {
  const grid = document.getElementById("company-grid");
  grid.innerHTML = companiesData
    .map((c, index) => {
      const currentIdx = companyCardIndices[index] || 0;
      const showArrows = c.photos.length > 1;
      return `
      <div
        role="button"
        tabindex="0"
        onclick="openCompanyModal(${index})"
        onkeydown="if(event.key==='Enter'||event.key===' ') openCompanyModal(${index})"
        class="text-left bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-amber-400/70 rounded-3xl overflow-hidden shadow-lg transition group flex flex-col cursor-pointer"
      >
        <div class="relative aspect-[16/10] bg-slate-900 overflow-hidden">
          <img
            id="company-img-${index}"
            src="${c.photos[currentIdx]}"
            alt="${c.name}"
            class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            onerror="this.src='https://placehold.co/600x375/0f172a/38bdf8?text=${encodeURIComponent(c.photos[currentIdx])}';"
          />
          <div class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/80 border border-emerald-400/40 font-mono text-[10px] text-emerald-300 font-semibold">
            ${c.tag}
          </div>
          ${
            showArrows
              ? `
            <button type="button" onclick="slideCompanyCard(event, ${index}, -1)" aria-label="Previous photo" class="carousel-arrow left-2">
              <i class="fa-solid fa-chevron-left"></i>
            </button>
            <button type="button" onclick="slideCompanyCard(event, ${index}, 1)" aria-label="Next photo" class="carousel-arrow right-2">
              <i class="fa-solid fa-chevron-right"></i>
            </button>
            <span id="company-counter-${index}" class="carousel-counter top-3 right-3">${currentIdx + 1} / ${c.photos.length}</span>
          `
              : ""
          }
          <div class="absolute bottom-2.5 left-2.5 right-2.5 photo-placeholder-badge text-amber-300 font-mono text-[10px] px-2.5 py-1 rounded-lg flex items-center justify-between">
            <span id="company-label-${index}" class="truncate"><i class="fa-solid fa-camera mr-1"></i>${c.photos[currentIdx]}</span>
            <span class="text-white/80 ml-2">CLICK</span>
          </div>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between gap-3">
          <div>
            <p class="font-mono text-[11px] text-amber-400 font-semibold">${c.day} · ${c.time}</p>
            <h3 class="font-display font-bold text-lg text-white mt-1 leading-snug group-hover:text-sky-300 transition">${c.name}</h3>
            <p class="text-xs text-slate-400 mt-1.5 flex items-center gap-1.5">
              <i class="fa-solid fa-location-dot text-rose-400"></i> ${c.location}
            </p>
          </div>
          <div class="pt-3 border-t border-slate-700/70 flex items-center justify-between text-xs font-mono text-sky-300">
            <span>View Details &amp; Notes</span>
            <i class="fa-solid fa-arrow-up-right-from-square group-hover:translate-x-0.5 transition"></i>
          </div>
        </div>
      </div>
    `;
    })
    .join("");
}

// Updates the image, filename label, and counter inside the modal
function updateModalPhoto() {
  const photos = companiesData[activeModalCompany].photos;
  const filename = photos[activeModalPhotoIndex];
  const img = document.getElementById("modal-img");

  img.src = filename;
  img.onerror = function () {
    this.src = `https://placehold.co/800x450/0f172a/f59e0b?text=${encodeURIComponent(filename)}`;
  };

  document.getElementById("modal-filename").innerHTML =
    `<i class="fa-solid fa-camera mr-1.5"></i>${filename}`;
  document.getElementById("modal-counter").textContent =
    `${activeModalPhotoIndex + 1} / ${photos.length}`;
}

// Company Modal Controls
function openCompanyModal(index) {
  activeModalCompany = index;
  activeModalPhotoIndex = companyCardIndices[index] || 0;

  const c = companiesData[index];
  const modal = document.getElementById("company-modal");

  updateModalPhoto();

  document.getElementById("modal-day").textContent = c.day;
  document.getElementById("modal-time").textContent = c.time;
  document.getElementById("modal-title").textContent = c.name;
  document.getElementById("modal-location").innerHTML =
    `<i class="fa-solid fa-location-dot text-rose-500"></i> ${c.location}`;
  document.getElementById("modal-desc").textContent = c.desc;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeCompanyModal() {
  const modal = document.getElementById("company-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

// Initialize everything on DOM load
document.addEventListener("DOMContentLoaded", () => {
  renderTimeline("all");
  renderItineraryBgDump();
  renderCompanies();

  // Day Tab Switching
  document.querySelectorAll(".day-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".day-tab").forEach((b) => {
        b.classList.remove("bg-slate-900", "text-amber-400", "shadow-md");
        b.classList.add("bg-white", "text-slate-700", "border", "border-slate-200");
      });
      btn.classList.remove("bg-white", "text-slate-700", "border", "border-slate-200");
      btn.classList.add("bg-slate-900", "text-amber-400", "shadow-md");
      renderTimeline(btn.dataset.day);
    });
  });

  // Modal Close Events
  document.getElementById("modal-close").addEventListener("click", closeCompanyModal);
  document.getElementById("company-modal").addEventListener("click", (e) => {
    if (e.target.id === "company-modal") {
      closeCompanyModal();
    }
  });

  document.getElementById("modal-prev").addEventListener("click", () => {
    const photos = companiesData[activeModalCompany].photos;
    activeModalPhotoIndex = (activeModalPhotoIndex - 1 + photos.length) % photos.length;
    updateModalPhoto();
  });

  document.getElementById("modal-next").addEventListener("click", () => {
    const photos = companiesData[activeModalCompany].photos;
    activeModalPhotoIndex = (activeModalPhotoIndex + 1) % photos.length;
    updateModalPhoto();
  });

  document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("company-modal");
    if (modal.classList.contains("hidden")) return;
    if (e.key === "ArrowLeft") document.getElementById("modal-prev").click();
    if (e.key === "ArrowRight") document.getElementById("modal-next").click();
    if (e.key === "Escape") closeCompanyModal();
  });

  // Mobile Menu Toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
    });
  });

  // Scroll Progress Bar
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    document.getElementById("route-progress").style.width = `${pct}%`;
  });
});