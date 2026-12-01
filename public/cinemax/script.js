const MOVIES = [
    {
      title:'Spider-Man: Beyond',
      icon:'🕷️',
      img:'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=900&q=80',
      dur:'122 min',
      genre:'Action',
      rating:'8.9',
      badge:'hot'
    },
    {
      title:'Pixel Realm',
      icon:'🎮',
      img:'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80',
      dur:'98 min',
      genre:'Fantasy',
      rating:'7.9',
      badge:''
    },
    {
      title:'Red Notice X',
      icon:'🔥',
      img:'https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?auto=format&fit=crop&w=900&q=80',
      dur:'134 min',
      genre:'Thriller',
      rating:'8.1',
      badge:'new'
    },
    {
      title:'Moonfall Legacy',
      icon:'🌕',
      img:'https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?auto=format&fit=crop&w=900&q=80',
      dur:'108 min',
      genre:'Sci-Fi',
      rating:'7.6',
      badge:''
    },
    {
      title:'Crimson Peak 2',
      icon:'🩸',
      img:'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1200&q=80',
      dur:'141 min',
      genre:'Horror',
      rating:'8.7',
      badge:'hot'
    },
    {
      title:'Love in Seoul',
      icon:'💖',
      img:'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=900&q=80',
      dur:'116 min',
      genre:'Romance',
      rating:'7.3',
      badge:'new'
    },
  ];
  
  const UPCOMING = [
    {
      title:'Void Walker',
      icon:'🕳️',
      img:'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?auto=format&fit=crop&w=900&q=80',
      dur:'129 min',
      genre:'Sci-Fi',
      rating:'?',
      badge:'soon'
    },
    {
      title:'The Crimson King',
      icon:'👑',
      img:'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=900&q=80',
      dur:'155 min',
      genre:'Epic',
      rating:'?',
      badge:'soon'
    },
    {
      title:'Digital Requiem',
      icon:'💻',
      img:'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=900&q=80',
      dur:'110 min',
      genre:'Drama',
      rating:'?',
      badge:'soon'
    },
    {
      title:'Frostbite',
      icon:'❄️',
      img:'https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=900&q=80',
      dur:'103 min',
      genre:'Horror',
      rating:'?',
      badge:'soon'
    },
  ];
  
  const SNACKS = [
    {id:'p',name:'Popcorn (L)',icon:'🍿',price:5.99},
    {id:'n',name:'Nachos',icon:'🧀',price:7.49},
    {id:'h',name:'Hot Dog',icon:'🌭',price:6.99},
    {id:'c',name:'Cola (L)',icon:'🥤',price:4.49},
    {id:'w',name:'Water',icon:'💧',price:2.49},
    {id:'i',name:'Ice Cream',icon:'🍦',price:5.49},
  ];
  
  let user = null;
  let bookings = JSON.parse(localStorage.getItem('cm_bookings') || '[]');
  let bk = {};
  
  function doLogin(){
    const e = document.getElementById('login-email').value.trim();
    const p = document.getElementById('login-password').value;
    if(!e || !p) return toast('Please fill in all fields.');
    const users = JSON.parse(localStorage.getItem('cm_users') || '[]');
    const u = users.find(x => x.email === e && x.pass === p);
    if(!u) return toast('Invalid email or password.');
    setUser(u);
  }
  
  function doSignup(){
    const n = document.getElementById('signup-name').value.trim();
    const e = document.getElementById('signup-email').value.trim();
    const p = document.getElementById('signup-password').value;
    if(!n || !e || !p) return toast('Please fill in all fields.');
    if(p.length < 6) return toast('Password must be 6+ characters.');
  
    const users = JSON.parse(localStorage.getItem('cm_users') || '[]');
    if(users.find(x => x.email === e)) return toast('Email already registered.');
  
    const u = { name:n, email:e, pass:p };
    users.push(u);
    localStorage.setItem('cm_users', JSON.stringify(users));
    setUser(u);
  }
  
  function guestLogin(){
    setUser({name:'Guest', email:'guest@cinemax.com', pass:''});
  }
  
  function setUser(u){
    user = u;
    const init = u.name[0].toUpperCase();
  
    ['nav-av','nav-av-2','p-avatar'].forEach(id => {
      const el = document.getElementById(id);
      if(el) el.textContent = init;
    });
  
    document.getElementById('p-name').textContent = u.name;
    document.getElementById('p-email').textContent = u.email;
    renderHome();
    showPage('page-home');
    toast(`Welcome, ${u.name}! 🎬`);
  }
  
  function doLogout(){
    user = null;
    showPage('page-login');
    toast('Logged out.');
  }
  
  function showPage(id){
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    if(id === 'page-profile') renderProfile();
    window.scrollTo(0,0);
  }
  
  function renderHome(){
    const s = document.getElementById('featured-strip');
    const m = MOVIES[4], s1 = MOVIES[0], s2 = MOVIES[2];
  
    s.innerHTML = `
      <div class="feat-main" onclick="openModal('${m.title}','${m.icon}','${m.dur}','${m.genre}','${m.img}')">
        <div class="feat-main-bg" style="background-image:url('${m.img}')"></div>
        <div class="feat-main-grad"></div>
        <div class="feat-hover"></div>
        <div class="feat-main-content">
          <div class="feat-tag">★ Featured</div>
          <div class="feat-main-title">${m.title}</div>
          <div class="feat-main-desc">A heart-pounding cinematic experience with stunning visuals and premium big-screen energy.</div>
          <div class="feat-meta">
            <span class="feat-meta-item">⏱ ${m.dur}</span>
            <span class="feat-meta-item">🎭 ${m.genre}</span>
            <span class="feat-meta-item">⭐ ${m.rating}</span>
          </div>
          <button class="feat-book-btn">Book Now</button>
        </div>
      </div>
  
      <div class="feat-side" onclick="openModal('${s1.title}','${s1.icon}','${s1.dur}','${s1.genre}','${s1.img}')">
        <div class="feat-side-bg" style="background-image:url('${s1.img}')"></div>
        <div class="feat-side-grad"></div>
        <div class="feat-side-content">
          <div class="feat-side-title">${s1.title}</div>
          <div class="feat-side-meta">${s1.genre} · ${s1.dur}</div>
        </div>
      </div>
  
      <div class="feat-side" onclick="openModal('${s2.title}','${s2.icon}','${s2.dur}','${s2.genre}','${s2.img}')">
        <div class="feat-side-bg" style="background-image:url('${s2.img}')"></div>
        <div class="feat-side-grad"></div>
        <div class="feat-side-content">
          <div class="feat-side-title">${s2.title}</div>
          <div class="feat-side-meta">${s2.genre} · ${s2.dur}</div>
        </div>
      </div>
    `;
  
    renderGrid('movies-grid', MOVIES, false);
    renderGrid('upcoming-grid', UPCOMING, true);
  }
  
  function renderGrid(id, list, soon){
    document.getElementById(id).innerHTML = list.map((m) => `
      <div class="movie-card" onclick="${soon ? `toast('${m.title} — Coming Soon!')` : `openModal('${m.title}','${m.icon}','${m.dur}','${m.genre}','${m.img}')`}">
        <div class="mc-poster">
          <img src="${m.img}" alt="${m.title}">
          ${m.badge ? `<div class="mc-badge badge-${m.badge}">${m.badge}</div>` : ''}
          ${!soon ? `<div class="mc-rating">★ ${m.rating}</div>` : ''}
          ${!soon ? `<div class="mc-overlay"><button class="mc-book-btn">Book Now</button></div>` : ''}
        </div>
        <div class="mc-title">${m.title}</div>
        <div class="mc-meta">
          <span class="mc-genre">${m.genre}</span>
          <span>${m.dur}</span>
        </div>
      </div>
    `).join('');
  }
  
  function openModal(title, icon, dur, genre, img){
    bk = {
      title,
      icon,
      dur,
      genre,
      img,
      date:null,
      time:null,
      seats:[],
      snacks:{},
      step:1
    };
  
    document.getElementById('m-icon').innerHTML = `<img src="${img}" alt="${title}">`;
    document.getElementById('m-title').textContent = title;
    document.getElementById('m-sub').textContent = `${genre} · ${dur}`;
  
    buildDates();
    buildTimes();
    buildSeats();
    buildSnacks();
    gotoStep(1);
    document.getElementById('modal').classList.add('open');
  }
  
  function closeModal(){
    document.getElementById('modal').classList.remove('open');
  }
  
  function buildDates(){
    const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const today = new Date();
    let html = '';
  
    for(let i=0;i<7;i++){
      const d = new Date(today);
      d.setDate(today.getDate()+i);
      const lbl = i===0 ? 'Today' : i===1 ? 'Tomorrow' : DAYS[d.getDay()];
      const ds = d.toLocaleDateString('en-US',{month:'short',day:'numeric'});
      html += `<div class="date-chip${i===0 ? ' active' : ''}" onclick="pickDate(this,'${ds}')"><span class="day">${lbl}</span><span class="num">${d.getDate()}</span></div>`;
    }
  
    document.getElementById('date-scroll').innerHTML = html;
    bk.date = new Date().toLocaleDateString('en-US',{month:'short',day:'numeric'});
  }
  
  function pickDate(el,d){
    document.querySelectorAll('.date-chip').forEach(x => x.classList.remove('active'));
    el.classList.add('active');
    bk.date = d;
    bk.time = null;
    document.querySelectorAll('.time-chip').forEach(x => x.classList.remove('active'));
    updateFoot();
  }
  
  function buildTimes(){
    const times = ['10:00 AM','12:15 PM','2:30 PM','4:45 PM','7:00 PM','9:15 PM','11:30 PM'];
    const halls = ['Hall A','Hall B','Hall C','Hall D','IMAX','Hall B','Hall A'];
    document.getElementById('times-grid').innerHTML = times.map((t,i) =>
      `<div class="time-chip" onclick="pickTime(this,'${t}')">${t}<span class="hall-tag">${halls[i]}</span></div>`
    ).join('');
  }
  
  function pickTime(el,t){
    document.querySelectorAll('.time-chip').forEach(x => x.classList.remove('active'));
    el.classList.add('active');
    bk.time = t;
    updateFoot();
  }
  
  function buildSeats(){
    const ROWS = ['A','B','C','D','E','F','G','H'];
    const PREM = ['D','E'];
    const PER = 14;
    let html = '';
  
    ROWS.forEach(r => {
      html += `<div class="seat-row-wrap"><span class="row-lbl">${r}</span>`;
      for(let s=1;s<=PER;s++){
        const taken = Math.random() < 0.22;
        const prem = PREM.includes(r);
        const sid = `${r}${s}`;
        if(s===8) html += `<div class="seat-gap"></div>`;
        html += `<div class="seat${taken ? ' taken' : ''}${prem ? ' premium' : ''}" id="seat-${sid}" data-id="${sid}" data-prem="${prem}" onclick="${taken ? '' : 'toggleSeat(this)'}" title="Seat ${sid}${prem ? ' (Premium)' : ''}"></div>`;
      }
      html += `</div>`;
    });
  
    document.getElementById('seatmap').innerHTML = html;
  }
  
  function toggleSeat(el){
    const id = el.dataset.id;
    const idx = bk.seats.indexOf(id);
  
    if(idx === -1){
      if(bk.seats.length >= 8) return toast('Max 8 seats per booking.');
      bk.seats.push(id);
      el.classList.add('chosen');
    } else {
      bk.seats.splice(idx,1);
      el.classList.remove('chosen');
    }
  
    updateFoot();
  }
  
  function buildSnacks(){
    document.getElementById('snacks-grid').innerHTML = SNACKS.map(s => `
      <div class="snack-tile" id="snk-${s.id}" onclick="addSnack('${s.id}',${s.price})">
        <div class="snack-ico">${s.icon}</div>
        <div class="snack-nm">${s.name}</div>
        <div class="snack-pr">$${s.price.toFixed(2)}</div>
        <div class="snack-count" id="sqty-${s.id}" style="display:none">0</div>
      </div>
    `).join('');
  }
  
  function addSnack(id){
    bk.snacks[id] = (bk.snacks[id] || 0) + 1;
    const el = document.getElementById(`sqty-${id}`);
    el.textContent = bk.snacks[id];
    el.style.display = 'flex';
    document.getElementById(`snk-${id}`).classList.add('added');
    updateFoot();
  }
  
  function getTotal(){
    const BASE = 13.50;
    const PREM = 5.50;
    let t = 0;
  
    bk.seats.forEach(s => {
      t += BASE + (['D','E'].includes(s[0]) ? PREM : 0);
    });
  
    Object.keys(bk.snacks).forEach(id => {
      const sn = SNACKS.find(x => x.id === id);
      t += sn.price * bk.snacks[id];
    });
  
    return t;
  }
  
  function updateFoot(){
    const seats = bk.seats.length;
    const total = getTotal();
    document.getElementById('foot-price').textContent = seats > 0 ? `$${(total + 1.50).toFixed(2)}` : '';
    document.getElementById('foot-seats').textContent = seats > 0 ? `${seats} seat${seats>1?'s':''} selected` : '';
  }
  
  function buildSummary(){
    const BASE = 13.50;
    const PREM = 5.50;
    let ticketTotal = 0;
    let snackHTML = '';
  
    bk.seats.forEach(s => {
      ticketTotal += BASE + (['D','E'].includes(s[0]) ? PREM : 0);
    });
  
    Object.keys(bk.snacks).forEach(id => {
      const sn = SNACKS.find(x => x.id === id);
      const sub = sn.price * bk.snacks[id];
      snackHTML += `<div class="summary-line"><span class="summary-line-lbl">${sn.icon} ${sn.name} ×${bk.snacks[id]}</span><span>$${sub.toFixed(2)}</span></div>`;
    });
  
    document.getElementById('summary-box').innerHTML = `
      <div class="summary-header">Order Summary</div>
      <div class="summary-line"><span class="summary-line-lbl">🎬 Film</span><span>${bk.title}</span></div>
      <div class="summary-line"><span class="summary-line-lbl">📅 Date & Time</span><span>${bk.date} · ${bk.time}</span></div>
      <div class="summary-line"><span class="summary-line-lbl">💺 Seats</span><span>${bk.seats.join(', ') || '—'}</span></div>
      <div class="summary-line"><span class="summary-line-lbl">🎟️ Tickets</span><span>$${ticketTotal.toFixed(2)}</span></div>
      ${snackHTML}
      <div class="summary-line"><span class="summary-line-lbl">Booking Fee</span><span>$1.50</span></div>
      <div class="summary-line total-line"><span class="total-lbl">Total</span><span class="total-val">$${(getTotal()+1.50).toFixed(2)}</span></div>
    `;
  }
  
  function gotoStep(n){
    bk.step = n;
    document.querySelectorAll('.booking-step').forEach(s => s.classList.remove('active'));
    document.getElementById(`bs${n}`).classList.add('active');
  
    for(let i=1;i<=4;i++){
      const t = document.getElementById(`st${i}`);
      t.classList.remove('active','done');
      if(i===n) t.classList.add('active');
      else if(i<n) t.classList.add('done');
    }
  
    const foot = document.getElementById('modal-foot');
    if(n===5){
      foot.style.display='none';
      return;
    }
  
    foot.style.display='flex';
    document.getElementById('btn-back').style.visibility = n===1 ? 'hidden' : 'visible';
    document.getElementById('btn-next').textContent = n===4 ? 'Confirm Booking ✓' : 'Continue →';
  
    if(n===4) buildSummary();
  }
  
  function nextStep(){
    if(bk.step===1 && !bk.time) return toast('Please select a showtime.');
    if(bk.step===2 && bk.seats.length===0) return toast('Please select at least 1 seat.');
    if(bk.step===4){
      confirmBooking();
      return;
    }
    gotoStep(bk.step+1);
  }
  
  function prevStep(){
    if(bk.step>1) gotoStep(bk.step-1);
  }
  
  function confirmBooking(){
    const code = 'CM' + Math.random().toString(36).substr(2,6).toUpperCase();
  
    const booking = {
      id: Date.now(),
      title: bk.title,
      icon: bk.icon,
      img: bk.img,
      genre: bk.genre,
      date: bk.date,
      time: bk.time,
      seats: [...bk.seats],
      total: (getTotal()+1.50).toFixed(2),
      status: 'upcoming',
      code
    };
  
    bookings.push(booking);
    localStorage.setItem('cm_bookings', JSON.stringify(bookings));
  
    document.getElementById('ticket-out').innerHTML = `
      <div class="ticket-top">
        <div class="ticket-film-row">
          <div class="ticket-film-icon">
            <img src="${booking.img}" alt="${booking.title}">
          </div>
          <div>
            <div class="ticket-film-title">${booking.title}</div>
            <div class="ticket-film-genre">${booking.genre}</div>
          </div>
        </div>
        <div class="ticket-perfs">
          <div><div class="ticket-perf-lbl">Date</div><div class="ticket-perf-val">${booking.date}</div></div>
          <div><div class="ticket-perf-lbl">Time</div><div class="ticket-perf-val">${booking.time}</div></div>
          <div><div class="ticket-perf-lbl">Seats</div><div class="ticket-perf-val">${booking.seats.join(', ')}</div></div>
          <div><div class="ticket-perf-lbl">Total Paid</div><div class="ticket-perf-val" style="color:var(--red)">$${booking.total}</div></div>
        </div>
      </div>
      <div class="ticket-sep"><div class="ticket-notch-l"></div><div class="ticket-notch-r"></div></div>
      <div class="ticket-bottom">
        <div class="ticket-code-lbl">Booking Code</div>
        <div class="ticket-code">${booking.code}</div>
      </div>
    `;
  
    gotoStep(5);
  }
  
  function renderProfile(){
    document.getElementById('p-booked').textContent = bookings.length;
    document.getElementById('p-watched').textContent = bookings.filter(b => b.status === 'watched').length;
  
    const list = document.getElementById('bookings-list');
  
    if(bookings.length===0){
      list.innerHTML = `<div style="text-align:center;padding:48px 24px;background:var(--bg2);border:1px dashed var(--border);border-radius:14px;color:var(--muted2);font-size:14px;">No bookings yet — <span style="color:var(--red);cursor:pointer" onclick="showPage('page-home')">browse films to get started</span></div>`;
      return;
    }
  
    list.innerHTML = bookings.slice().reverse().map(b => `
      <div class="booking-card">
        <div class="bc-left">
          <div class="bc-icon" style="overflow:hidden;padding:0;">
            <img src="${b.img}" alt="${b.title}" style="width:100%;height:100%;object-fit:cover;border-radius:10px;">
          </div>
          <div>
            <div class="bc-title">${b.title}</div>
            <div class="bc-meta">${b.date} · ${b.time} · Seats: ${b.seats.join(', ')} · <span style="color:var(--red)">$${b.total}</span> · Code: <b>${b.code}</b></div>
          </div>
        </div>
        <div class="bc-badge ${b.status==='upcoming' ? 'bc-upcoming' : 'bc-past'}">${b.status==='upcoming' ? 'Upcoming' : 'Watched'}</div>
      </div>
    `).join('');
  }
  
  function toast(msg){
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 2800);
  }
  
  document.getElementById('modal').addEventListener('click', function(e){
    if(e.target===this) closeModal();
  });