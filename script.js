(function () {
    'use strict';

    const STORAGE_KEY = 'protrack_state_v1';
    const LEGACY_STORAGE_KEY = 'trackcircle_state_v1';
    const COLORS = ['#3B5BDB', '#0284C7', '#0F172A', '#6366F1', '#059669', '#0D9488', '#7C3AED', '#E11D48', '#D97706', '#475569'];
    const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const REACTIONS = ['🔥', '💪', '👏', '🎯'];

    const ICONS = {
      dumbbell: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/></svg>',
      book: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      code: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
      flame: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
      heart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
      target: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
      droplet: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
      trophy: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
      leaf: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
      pen: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>'
    };

    const TEMPLATES = {
      gym: {
        name: 'Gym & Consistency',
        category: 'Fitness',
        desc: 'Daily morning & evening workouts, protein tracking, and cardio sessions.',
        icon: 'dumbbell',
        color: '#3B5BDB',
        elements: [
          { name: 'Morning Session', type: 'checkbox', target: 1, unit: '', step: 1, hint: 'Compound lifts or warmup before 9 AM' },
          { name: 'Evening Session', type: 'checkbox', target: 1, unit: '', step: 1, hint: 'Accessory work & stretching' },
          { name: 'Food / Protein Goal', type: 'number', target: 130, unit: 'g', step: 10, hint: 'Log total protein intake for the day' },
          { name: 'Cardio', type: 'timer', target: 30, unit: 'min', step: 5, hint: 'Incline walk, run, cycling, or HIIT' }
        ]
      },
      study: {
        name: 'Deep Study Club',
        category: 'Learning',
        desc: 'Daily focus sessions, notes, practice sets, and revision check-ins.',
        icon: 'book',
        color: '#4F46E5',
        elements: [
          { name: 'Morning Focus Block', type: 'timer', target: 90, unit: 'min', step: 15, hint: 'Phone away, single subject deep work' },
          { name: 'Practice Problems', type: 'number', target: 20, unit: 'qs', step: 5, hint: 'Solve timed MCQs or exercises' },
          { name: 'Evening Revision', type: 'checkbox', target: 1, unit: '', step: 1, hint: 'Active recall & flashcards review' },
          { name: 'Short Notes Updated', type: 'checkbox', target: 1, unit: '', step: 1, hint: 'Summarize key concepts in your own words' }
        ]
      },
      reading: {
        name: 'Daily Reading Circle',
        category: 'Learning',
        desc: 'Build a daily reading habit — finish 2 books a month together.',
        icon: 'pen',
        color: '#D97706',
        elements: [
          { name: 'Pages Read', type: 'number', target: 25, unit: 'pages', step: 5, hint: 'Any non-fiction or fiction book' },
          { name: 'Reading Session', type: 'timer', target: 30, unit: 'min', step: 5, hint: 'Distraction-free reading block' },
          { name: 'Share 1 Takeaway', type: 'checkbox', target: 1, unit: '', step: 1, hint: 'Drop a quote or note in group chat' }
        ]
      },
      wellness: {
        name: 'Healthy Living',
        category: 'Health',
        desc: 'Hydration, daily steps, clean meals, and mindful recovery.',
        icon: 'leaf',
        color: '#059669',
        elements: [
          { name: 'Water Intake', type: 'number', target: 3, unit: 'L', step: 0.5, hint: 'Stay hydrated across the day' },
          { name: 'Daily Steps', type: 'number', target: 8000, unit: 'steps', step: 1000, hint: 'Walk after meals to hit target' },
          { name: 'Clean Meals', type: 'checkbox', target: 1, unit: '', step: 1, hint: 'Whole foods, no late-night junk' },
          { name: 'Meditation / Stretch', type: 'timer', target: 15, unit: 'min', step: 5, hint: 'Calm wind-down before sleep' }
        ]
      },
      coding: {
        name: '100 Days of Code',
        category: 'Productivity',
        desc: 'Ship code daily, solve algorithms, and keep your streak green.',
        icon: 'code',
        color: '#2563EB',
        elements: [
          { name: 'Build / Project Time', type: 'timer', target: 60, unit: 'min', step: 15, hint: 'Push at least one meaningful commit' },
          { name: 'DSA Problems', type: 'number', target: 2, unit: 'probs', step: 1, hint: 'Focus on clean explanation & edge cases' },
          { name: 'Git Commit Shipped', type: 'checkbox', target: 1, unit: '', step: 1, hint: 'Keep the daily contribution streak alive' }
        ]
      }
    };

    function escapeHtml(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function uid(prefix) {
      return prefix + '-' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
    }

    function makeCode(name) {
      const clean = (name || 'TRK').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4).padEnd(3, 'X');
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let rand = '';
      for (let i = 0; i < 4; i++) rand += chars[Math.floor(Math.random() * chars.length)];
      return clean + '-' + rand;
    }

    function initialsOf(name) {
      const parts = (name || 'U').trim().split(/\s+/);
      if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
      return (parts[0].slice(0, 2) || 'U').toUpperCase();
    }

    function todayStr() {
      const d = new Date();
      return toDateStr(d);
    }

    function toDateStr(d) {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return y + '-' + m + '-' + day;
    }

    function parseDate(str) {
      const parts = str.split('-').map(Number);
      return new Date(parts[0], parts[1] - 1, parts[2]);
    }

    function addDays(dateStr, delta) {
      const d = parseDate(dateStr);
      d.setDate(d.getDate() + delta);
      return toDateStr(d);
    }

    function formatDisplayDate(dateStr) {
      const t = todayStr();
      if (dateStr === t) return 'Today';
      if (dateStr === addDays(t, -1)) return 'Yesterday';
      if (dateStr === addDays(t, 1)) return 'Tomorrow';
      const d = parseDate(dateStr);
      return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
    }

    function formatTime(ts) {
      const d = new Date(ts);
      const diff = Date.now() - ts;
      if (diff < 60 * 1000) return 'Just now';
      if (diff < 60 * 60 * 1000) return Math.floor(diff / 60000) + 'm ago';
      if (toDateStr(d) === todayStr()) {
        return d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
      }
      return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    }

    function encodeBase64Url(obj) {
      const json = JSON.stringify(obj);
      const utf8 = unescape(encodeURIComponent(json));
      return btoa(utf8).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }

    function decodeBase64Url(str) {
      let b64 = str.replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      const utf8 = atob(b64);
      return JSON.parse(decodeURIComponent(escape(utf8)));
    }

    function showToast(msg) {
      const wrap = document.getElementById('toastWrap');
      const el = document.createElement('div');
      el.className = 'toast';
      el.textContent = msg;
      wrap.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.25s';
        setTimeout(() => el.remove(), 260);
      }, 2800);
    }

    function copyText(text, okMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(okMsg || 'Copied!')).catch(() => fallbackCopy(text, okMsg));
      } else {
        fallbackCopy(text, okMsg);
      }
    }

    function fallbackCopy(text, okMsg) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(okMsg || 'Copied!');
      } catch (e) {
        showToast('Press Ctrl+C to copy');
      }
      ta.remove();
    }

    function buildDemoState() {
      const t = todayStr();
      const me = { id: 'u-me', name: 'Arjun Nair', handle: '@arjun', color: '#3B5BDB', initials: 'AN' };
      const m2 = { id: 'u-maya', name: 'Maya Lin', handle: '@mayalin', color: '#0284C7', initials: 'ML', joinedAt: Date.now() - 86400000 * 24, cheersReceived: 18 };
      const m3 = { id: 'u-dev', name: 'Dev Patel', handle: '@devfit', color: '#475569', initials: 'DP', joinedAt: Date.now() - 86400000 * 21, cheersReceived: 14 };
      const m4 = { id: 'u-sara', name: 'Sara Khan', handle: '@sarak', color: '#6366F1', initials: 'SK', joinedAt: Date.now() - 86400000 * 17, cheersReceived: 12 };
      const m5 = { id: 'u-leo', name: 'Leo Brooks', handle: '@leob', color: '#059669', initials: 'LB', joinedAt: Date.now() - 86400000 * 12, cheersReceived: 9 };

      const gymTopic = {
        id: 'topic-gym',
        code: 'GYM-4K9P',
        name: 'Gym Squad',
        category: 'Fitness',
        description: 'Morning & evening workouts, daily protein goals, and cardio. Show up every day and cheer the circle!',
        icon: 'dumbbell',
        color: '#3B5BDB',
        createdBy: { id: me.id, name: me.name },
        createdAt: Date.now() - 86400000 * 25,
        elements: [
          { id: 'el-mrng', name: 'Morning Session', type: 'checkbox', target: 1, unit: '', step: 1, hint: 'Strength training or mobility before 9 AM', days: [0,1,2,3,4,5,6] },
          { id: 'el-eve', name: 'Evening Session', type: 'checkbox', target: 1, unit: '', step: 1, hint: 'Accessory lifts, abs, or stretching', days: [0,1,2,3,4,5,6] },
          { id: 'el-food', name: 'Food / Protein', type: 'number', target: 130, unit: 'g', step: 10, hint: 'Hit daily protein target with clean meals', days: [0,1,2,3,4,5,6] },
          { id: 'el-cardio', name: 'Cardio', type: 'timer', target: 30, unit: 'min', step: 5, hint: 'Run, brisk walk, cycling, or jump rope', days: [0,1,2,3,4,5,6] }
        ],
        members: [
          { ...me, joinedAt: Date.now() - 86400000 * 25, cheersReceived: 15 },
          m2, m3, m4, m5
        ],
        logs: {},
        messages: [
          {
            id: 'msg-1', memberId: 'system', memberName: 'System', type: 'system',
            text: 'Arjun Nair created Gym Squad — share the invite link to bring more members in!',
            reactions: {}, ts: Date.now() - 86400000 * 3
          },
          {
            id: 'msg-2', memberId: m2.id, memberName: m2.name, memberColor: m2.color, memberInitials: m2.initials,
            type: 'checkin',
            text: 'Crushed leg day morning & evening! Protein dialed in early.',
            checkinData: { pct: 100, done: 4, total: 4, streak: 9, items: ['Morning Session', 'Evening Session', 'Food / Protein (140g)', 'Cardio (35 min)'] },
            reactions: { '🔥': [me.id, m3.id, m4.id], '💪': [me.id] },
            ts: Date.now() - 3600000 * 4
          },
          {
            id: 'msg-3', memberId: m3.id, memberName: m3.name, memberColor: m3.color, memberInitials: m3.initials,
            type: 'text',
            text: 'Who else is hitting 30 min incline walk today? Legs are sore from yesterday 😅',
            reactions: { '👏': [m2.id, m4.id] },
            ts: Date.now() - 3600000 * 2
          },
          {
            id: 'msg-4', memberId: m4.id, memberName: m4.name, memberColor: m4.color, memberInitials: m4.initials,
            type: 'text',
            text: 'Doing 30 min cycling after work! Keep the streak alive team.',
            reactions: { '🎯': [me.id, m3.id] },
            ts: Date.now() - 1800000
          }
        ]
      };

      for (let i = 27; i >= 0; i--) {
        const dStr = addDays(t, -i);
        gymTopic.logs[dStr] = {};
        const profiles = [
          { id: me.id, rate: i === 0 ? 0.5 : 0.78, mrng: i === 0 ? true : (i % 5 !== 0), eve: i === 0 ? false : (i % 3 !== 0), food: i === 0 ? 90 : (110 + (i * 11) % 35), cardio: i === 0 ? 20 : (i % 4 === 0 ? 15 : 32) },
          { id: m2.id, rate: 0.92, mrng: true, eve: i % 6 !== 0, food: 135 + (i % 4) * 5, cardio: 35 },
          { id: m3.id, rate: 0.82, mrng: i % 4 !== 0, eve: true, food: 120 + (i % 5) * 6, cardio: i % 5 === 0 ? 20 : 30 },
          { id: m4.id, rate: 0.72, mrng: i % 3 !== 0, eve: i % 2 === 0, food: 115 + (i % 4) * 8, cardio: i % 3 === 0 ? 30 : 25 },
          { id: m5.id, rate: 0.58, mrng: i % 2 === 0, eve: i % 3 === 0, food: 100 + (i % 6) * 10, cardio: i % 2 === 0 ? 30 : 10 }
        ];
        profiles.forEach(p => {
          if (i > 12 && p.id === m5.id) return;
          if (i > 17 && p.id === m4.id) return;
          gymTopic.logs[dStr][p.id] = {
            'el-mrng': { done: p.mrng, value: p.mrng ? 1 : 0, note: i === 0 && p.id === me.id ? 'Push day: bench + incline DB' : '', updatedAt: Date.now() },
            'el-eve': { done: p.eve, value: p.eve ? 1 : 0, note: '', updatedAt: Date.now() },
            'el-food': { done: p.food >= 130, value: p.food, note: i === 0 && p.id === me.id ? 'Oats + eggs + chicken bowl' : '', updatedAt: Date.now() },
            'el-cardio': { done: p.cardio >= 30, value: p.cardio, note: i === 0 && p.id === me.id ? '20m treadmill so far' : '', updatedAt: Date.now() }
          };
        });
      }

      const studyTopic = {
        id: 'topic-study',
        code: 'STDY-8M2R',
        name: 'Deep Study Club',
        category: 'Learning',
        description: 'Focused 90-minute morning blocks, active recall, and daily problem solving.',
        icon: 'book',
        color: '#4F46E5',
        createdBy: { id: m2.id, name: m2.name },
        createdAt: Date.now() - 86400000 * 14,
        elements: [
          { id: 'st-focus', name: 'Deep Focus Block', type: 'timer', target: 90, unit: 'min', step: 15, hint: 'No phone, single task timer', days: [1,2,3,4,5,6] },
          { id: 'st-pages', name: 'Pages / Notes', type: 'number', target: 25, unit: 'pages', step: 5, hint: 'Textbook or technical documentation', days: [0,1,2,3,4,5,6] },
          { id: 'st-rev', name: 'Evening Revision', type: 'checkbox', target: 1, unit: '', step: 1, hint: '15-min spaced repetition review', days: [0,1,2,3,4,5,6] }
        ],
        members: [
          { ...me, joinedAt: Date.now() - 86400000 * 10, cheersReceived: 6 },
          { ...m2, cheersReceived: 11 },
          { ...m4, cheersReceived: 8 }
        ],
        logs: {},
        messages: [
          {
            id: 'sm-1', memberId: m2.id, memberName: m2.name, memberColor: m2.color, memberInitials: m2.initials,
            type: 'text',
            text: 'Welcome to Deep Study Club! Drop your focus minutes in the timer tab whenever you wrap up.',
            reactions: { '🔥': [me.id, m4.id] },
            ts: Date.now() - 3600000 * 5
          }
        ]
      };

      for (let i = 13; i >= 0; i--) {
        const dStr = addDays(t, -i);
        studyTopic.logs[dStr] = {
          [me.id]: {
            'st-focus': { done: i > 0 && i % 3 !== 0, value: i === 0 ? 45 : (i % 3 === 0 ? 60 : 95), note: '', updatedAt: Date.now() },
            'st-pages': { done: i > 0, value: i === 0 ? 15 : 28, note: '', updatedAt: Date.now() },
            'st-rev': { done: i > 0 && i % 2 === 0, value: i > 0 && i % 2 === 0 ? 1 : 0, note: '', updatedAt: Date.now() }
          },
          [m2.id]: {
            'st-focus': { done: true, value: 95, note: '', updatedAt: Date.now() },
            'st-pages': { done: true, value: 30, note: '', updatedAt: Date.now() },
            'st-rev': { done: i % 4 !== 0, value: i % 4 !== 0 ? 1 : 0, note: '', updatedAt: Date.now() }
          },
          [m4.id]: {
            'st-focus': { done: i % 2 === 0, value: i % 2 === 0 ? 90 : 50, note: '', updatedAt: Date.now() },
            'st-pages': { done: true, value: 25, note: '', updatedAt: Date.now() },
            'st-rev': { done: true, value: 1, note: '', updatedAt: Date.now() }
          }
        };
      }

      return {
        version: 2,
        user: me,
        activeProfileId: me.id,
        profiles: [{ ...me }],
        activeTopicId: gymTopic.id,
        activeTab: 'track',
        selectedDate: t,
        lbRange: 'week',
        topics: [gymTopic, studyTopic],
        sync: {
          enabled: false,
          firebaseUrl: '',
          roomId: 'protrack-main',
          lastSyncedAt: null,
          status: 'local'
        }
      };
    }

    let state = loadState();
    let activeTimers = {};
    let timerInterval = null;
    let syncPollTimer = null;
    let pendingInviteTopic = null;
    let draftElements = [];
    let ctSelectedColor = COLORS[0];
    let ctSelectedIcon = 'dumbbell';
    let pfSelectedColor = COLORS[0];
    let npSelectedColor = COLORS[1];
    let emSelectedDays = [0,1,2,3,4,5,6];

    function normalizeProfiles(parsed) {
      if (!Array.isArray(parsed.profiles) || !parsed.profiles.length) {
        parsed.profiles = parsed.user ? [{ ...parsed.user }] : [{ id: 'u-me', name: 'User', handle: '@user', color: COLORS[0], initials: 'U' }];
      }
      if (!parsed.activeProfileId || !parsed.profiles.find(p => p.id === parsed.activeProfileId)) {
        parsed.activeProfileId = parsed.profiles[0].id;
      }
      parsed.user = { ...parsed.profiles.find(p => p.id === parsed.activeProfileId) };
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.topics && parsed.user) {
            parsed.selectedDate = todayStr();
            normalizeProfiles(parsed);
            if (!parsed.sync) parsed.sync = { enabled: false, firebaseUrl: '', roomId: 'protrack-main', lastSyncedAt: null, status: 'local' };
            return parsed;
          }
        }
      } catch (e) {  }
      return buildDemoState();
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        showToast('Warning: browser storage is full.');
      }
    }

    function getActiveTopic() {
      return state.topics.find(t => t.id === state.activeTopicId) || state.topics[0] || null;
    }

    function isScheduledOn(el, dateStr) {
      const days = Array.isArray(el.days) && el.days.length ? el.days : [0,1,2,3,4,5,6];
      return days.includes(parseDate(dateStr).getDay());
    }

    function getEntry(topic, dateStr, memberId, elId) {
      const day = topic.logs && topic.logs[dateStr];
      if (!day || !day[memberId]) return { done: false, value: 0, note: '' };
      return day[memberId][elId] || { done: false, value: 0, note: '' };
    }

    function ensureEntry(topic, dateStr, memberId, elId) {
      if (!topic.logs) topic.logs = {};
      if (!topic.logs[dateStr]) topic.logs[dateStr] = {};
      if (!topic.logs[dateStr][memberId]) topic.logs[dateStr][memberId] = {};
      if (!topic.logs[dateStr][memberId][elId]) {
        topic.logs[dateStr][memberId][elId] = { done: false, value: 0, note: '', updatedAt: Date.now() };
      }
      return topic.logs[dateStr][memberId][elId];
    }

    function isElDone(el, entry) {
      if (!entry) return false;
      if (el.type === 'checkbox') return Boolean(entry.done);
      return Number(entry.value || 0) >= Number(el.target || 1);
    }

    function elProgressRatio(el, entry) {
      if (!entry) return 0;
      if (el.type === 'checkbox') return entry.done ? 1 : 0;
      const target = Math.max(1, Number(el.target || 1));
      return Math.min(1, Math.max(0, Number(entry.value || 0) / target));
    }

    function getDayStats(topic, dateStr, memberId) {
      const scheduled = topic.elements.filter(el => isScheduledOn(el, dateStr));
      if (!scheduled.length) return { done: 0, total: 0, pct: 0, points: 0, ratioSum: 0 };
      let done = 0;
      let ratioSum = 0;
      let points = 0;
      scheduled.forEach(el => {
        const entry = getEntry(topic, dateStr, memberId, el.id);
        const r = elProgressRatio(el, entry);
        ratioSum += r;
        if (isElDone(el, entry)) {
          done++;
          points += 10;
        } else if (r > 0) {
          points += Math.round(r * 8);
        }
      });
      if (done === scheduled.length && scheduled.length > 0) points += 5;
      return {
        done,
        total: scheduled.length,
        pct: Math.round((ratioSum / scheduled.length) * 100),
        points,
        ratioSum
      };
    }

    function getMemberStreak(topic, memberId) {
      let streak = 0;
      const t = todayStr();
      const startToday = getDayStats(topic, t, memberId);
      let cursor = startToday.done > 0 ? t : addDays(t, -1);
      for (let i = 0; i < 365; i++) {
        const st = getDayStats(topic, cursor, memberId);
        if (st.total > 0 && st.done > 0) {
          streak++;
          cursor = addDays(cursor, -1);
        } else {
          break;
        }
      }
      return streak;
    }

    function getElementStreak(topic, el, memberId) {
      let streak = 0;
      let cursor = todayStr();
      if (!isElDone(el, getEntry(topic, cursor, memberId, el.id))) {
        cursor = addDays(cursor, -1);
      }
      for (let i = 0; i < 365; i++) {
        if (!isScheduledOn(el, cursor)) {
          cursor = addDays(cursor, -1);
          continue;
        }
        if (isElDone(el, getEntry(topic, cursor, memberId, el.id))) {
          streak++;
          cursor = addDays(cursor, -1);
        } else {
          break;
        }
      }
      return streak;
    }

    function getLeaderboard(topic, range) {
      const days = range === 'week' ? 7 : 30;
      const t = todayStr();
      const rows = topic.members.map(m => {
        let totalPoints = 0;
        let activeDays = 0;
        let sumPct = 0;
        for (let i = 0; i < days; i++) {
          const dStr = addDays(t, -i);
          const ds = getDayStats(topic, dStr, m.id);
          totalPoints += ds.points;
          if (ds.done > 0) activeDays++;
          sumPct += ds.pct;
        }
        const streak = getMemberStreak(topic, m.id);
        return {
          member: m,
          points: totalPoints + Math.min(streak * 2, 20),
          activeDays,
          avgPct: Math.round(sumPct / days),
          streak,
          cheers: m.cheersReceived || 0
        };
      });
      rows.sort((a, b) => b.points - a.points || b.streak - a.streak || b.avgPct - a.avgPct);
      return rows;
    }

    function getRecentDates(count) {
      const t = todayStr();
      const out = [];
      for (let i = count - 1; i >= 0; i--) out.push(addDays(t, -i));
      return out;
    }

    function renderAll() {
      renderSidebar();
      renderTopbar();
      renderMainContent();
      updateSyncUI();
    }

    function renderSidebar() {
      const list = document.getElementById('topicList');
      document.getElementById('topicCountLbl').textContent = state.topics.length;
      const t = todayStr();

      if (!state.topics.length) {
        list.innerHTML = '<div style="padding:14px 8px;color:var(--text-muted);font-size:12.5px;text-align:center;">No topics yet. Create one to start tracking!</div>';
      } else {
        list.innerHTML = state.topics.map(topic => {
          const active = topic.id === state.activeTopicId;
          const ds = getDayStats(topic, t, state.user.id);
          return (
            '<button class="topic-item ' + (active ? 'active' : '') + '" data-select-topic="' + escapeHtml(topic.id) + '">' +
              '<span class="topic-icon" style="background:' + escapeHtml(topic.color || '#3B5BDB') + '">' + (ICONS[topic.icon] || ICONS.target) + '</span>' +
              '<span class="topic-meta">' +
                '<div class="topic-name">' + escapeHtml(topic.name) + '</div>' +
                '<div class="topic-sub">' +
                  '<span>' + topic.elements.length + ' elements</span>' +
                  '<span>·</span>' +
                  '<span>' + topic.members.length + ' members</span>' +
                '</div>' +
              '</span>' +
              '<span class="topic-pct tabular">' + ds.pct + '%</span>' +
            '</button>'
          );
        }).join('');
      }

      const av = document.getElementById('sidebarAvatar');
      av.style.background = state.user.color || '#3B5BDB';
      av.textContent = state.user.initials || initialsOf(state.user.name);
      document.getElementById('sidebarUserName').textContent = state.user.name;
      document.getElementById('sidebarUserHandle').textContent = state.user.handle || '@member';
    }

    function renderTopbar() {
      const topic = getActiveTopic();
      const titleEl = document.getElementById('topbarTitle');
      const subEl = document.getElementById('topbarSub');
      const addElBtn = document.getElementById('topbarAddElBtn');
      const invBtn = document.getElementById('topbarInviteBtn');

      if (!topic) {
        titleEl.textContent = 'ProTrack';
        subEl.textContent = 'Create or join a community topic';
        addElBtn.style.display = 'none';
        invBtn.style.display = 'none';
        return;
      }
      titleEl.textContent = topic.name;
      subEl.textContent = topic.category + ' · Code ' + topic.code + ' · ' + topic.members.length + ' members';
      addElBtn.style.display = '';
      invBtn.style.display = '';
    }

    function renderMainContent() {
      const main = document.getElementById('mainContent');
      const topic = getActiveTopic();

      if (!topic) {
        main.innerHTML =
          '<div class="empty-state">' +
            '<div style="color:var(--accent);">' + ICONS.target + '</div>' +
            '<div class="empty-title">Welcome to ProTrack</div>' +
            '<div class="empty-sub">Create your first topic (Gym, Study, Reading…) or join a friend\'s invite link.</div>' +
            '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">' +
              '<button class="btn btn-primary" id="emptyCreateBtn">Create Topic</button>' +
              '<button class="btn btn-secondary" id="emptyJoinBtn">Join Invite Link</button>' +
            '</div>' +
          '</div>';
        document.getElementById('emptyCreateBtn').onclick = () => openCreateTopicModal();
        document.getElementById('emptyJoinBtn').onclick = () => openModal('joinModal');
        return;
      }

      const dStr = state.selectedDate || todayStr();
      const ds = getDayStats(topic, dStr, state.user.id);
      const streak = getMemberStreak(topic, state.user.id);
      const weekStats = getLeaderboard(topic, 'week');
      const myRankIdx = weekStats.findIndex(r => r.member.id === state.user.id);
      const myRank = myRankIdx >= 0 ? '#' + (myRankIdx + 1) : '—';
      const myWeekPts = myRankIdx >= 0 ? weekStats[myRankIdx].points : 0;

      const r = 36;
      const circ = 2 * Math.PI * r;
      const dashOffset = circ * (1 - ds.pct / 100);

      const avatarsHtml = topic.members.slice(0, 5).map(m =>
        '<span class="avatar" style="background:' + escapeHtml(m.color) + '" title="' + escapeHtml(m.name) + '">' + escapeHtml(m.initials || initialsOf(m.name)) + '</span>'
      ).join('') + (topic.members.length > 5 ? '<span class="member-more">+' + (topic.members.length - 5) + '</span>' : '');

      let tabContent = '';
      if (state.activeTab === 'track') tabContent = buildTrackTab(topic, dStr);
      else if (state.activeTab === 'leaderboard') tabContent = buildLeaderboardTab(topic);
      else if (state.activeTab === 'chat') tabContent = buildChatTab(topic);
      else if (state.activeTab === 'analytics') tabContent = buildAnalyticsTab(topic);

      main.innerHTML =
        '<section class="hero-card">' +
          '<div class="ring-wrap">' +
            '<svg width="88" height="88" viewBox="0 0 88 88">' +
              '<circle cx="44" cy="44" r="' + r + '" fill="none" stroke="#E2E8F0" stroke-width="8" />' +
              '<circle cx="44" cy="44" r="' + r + '" fill="none" stroke="' + escapeHtml(ds.pct === 100 ? '#10B981' : (topic.color || '#3B5BDB')) + '" stroke-width="8" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(2) + '" stroke-dashoffset="' + dashOffset.toFixed(2) + '" style="transition:stroke-dashoffset 0.35s ease;" />' +
            '</svg>' +
            '<div class="ring-center">' +
              '<div class="ring-pct tabular">' + ds.pct + '%</div>' +
              '<div class="ring-lbl">' + escapeHtml(dStr === todayStr() ? 'Today' : 'Day') + '</div>' +
            '</div>' +
          '</div>' +

          '<div class="hero-main">' +
            '<div class="hero-top-row">' +
              '<span class="chip chip-teal">' + escapeHtml(topic.category) + '</span>' +
              '<span class="chip chip-amber">🔥 ' + streak + '-day streak</span>' +
              '<span class="chip chip-indigo">Rank ' + myRank + ' this week</span>' +
            '</div>' +
            '<p class="hero-desc">' + escapeHtml(topic.description || 'Track daily elements, climb the weekly leaderboard, and stay accountable together.') + '</p>' +
            '<div class="hero-stats">' +
              '<div><div class="h-stat-val tabular">' + ds.done + ' / ' + ds.total + '</div><div class="h-stat-lbl">Completed</div></div>' +
              '<div><div class="h-stat-val tabular">' + myWeekPts + ' pts</div><div class="h-stat-lbl">Weekly score</div></div>' +
              '<div><div class="h-stat-val tabular">' + topic.members.length + '</div><div class="h-stat-lbl">Community</div></div>' +
              '<div><div class="h-stat-val tabular">' + topic.messages.length + '</div><div class="h-stat-lbl">Chat posts</div></div>' +
            '</div>' +
          '</div>' +

          '<div class="hero-actions">' +
            '<div class="member-stack">' + avatarsHtml + '</div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              '<button class="btn btn-soft btn-sm" id="shareCheckinHeroBtn">Post Check-In</button>' +
              '<button class="btn btn-secondary btn-sm btn-icon" id="topicSettingsBtn" title="Topic settings" aria-label="Topic settings">' +
                '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09c-.658.003-1.25.396-1.51 1z"/></svg>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<div class="tabs-bar">' +
          '<div class="tabs" role="tablist">' +
            '<button class="tab-btn ' + (state.activeTab === 'track' ? 'active' : '') + '" data-tab="track">Daily Tracker <span class="tab-count">' + topic.elements.length + '</span></button>' +
            '<button class="tab-btn ' + (state.activeTab === 'leaderboard' ? 'active' : '') + '" data-tab="leaderboard">Leaderboard <span class="tab-count">' + topic.members.length + '</span></button>' +
            '<button class="tab-btn ' + (state.activeTab === 'chat' ? 'active' : '') + '" data-tab="chat">Group Chat <span class="tab-count">' + topic.messages.length + '</span></button>' +
            '<button class="tab-btn ' + (state.activeTab === 'analytics' ? 'active' : '') + '" data-tab="analytics">Insights</button>' +
          '</div>' +
          (state.activeTab === 'track' ? (
            '<div class="date-bar">' +
              '<button class="icon-btn" id="prevDateBtn" aria-label="Previous day"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg></button>' +
              '<span class="date-display">' + escapeHtml(formatDisplayDate(dStr)) + '</span>' +
              '<button class="icon-btn" id="nextDateBtn" aria-label="Next day"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 18l6-6-6-6"/></svg></button>' +
              '<input type="date" class="date-input-hidden" id="datePickerInput" value="' + escapeHtml(dStr) + '" aria-label="Pick date" />' +
            '</div>'
          ) : '') +
        '</div>' +

        tabContent;

      bindMainEvents(topic, dStr);
      if (state.activeTab === 'chat') {
        const box = document.getElementById('chatMessagesBox');
        if (box) box.scrollTop = box.scrollHeight;
      }
    }

    function buildTrackTab(topic, dStr) {
      const weekDates = getRecentDates(7);
      const t = todayStr();

      const cardsHtml = topic.elements.map(el => {
        const scheduled = isScheduledOn(el, dStr);
        const entry = getEntry(topic, dStr, state.user.id, el.id);
        const done = isElDone(el, entry);
        const ratio = elProgressRatio(el, entry);
        const elStreak = getElementStreak(topic, el, state.user.id);

        let controlHtml = '';
        if (el.type === 'checkbox') {
          controlHtml =
            '<button class="check-btn ' + (done ? 'checked' : '') + '" data-toggle-el="' + escapeHtml(el.id) + '">' +
              '<span class="check-box">' + (done ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' : '') + '</span>' +
              '<span>' + (done ? 'Completed for ' + escapeHtml(formatDisplayDate(dStr)) : 'Mark session as done') + '</span>' +
            '</button>';
        } else if (el.type === 'number') {
          const val = Number(entry.value || 0);
          const pct = Math.round(ratio * 100);
          controlHtml =
            '<div class="num-wrap">' +
              '<div class="num-row">' +
                '<button class="num-step-btn" data-num-delta="-' + escapeHtml(el.step || 1) + '" data-el-id="' + escapeHtml(el.id) + '" aria-label="Decrease">−</button>' +
                '<div class="num-input-group">' +
                  '<input class="num-input tabular" type="number" step="any" min="0" value="' + escapeHtml(val) + '" data-num-input="' + escapeHtml(el.id) + '" aria-label="' + escapeHtml(el.name) + ' value" />' +
                  '<span class="num-target">/ ' + escapeHtml(el.target) + ' ' + escapeHtml(el.unit || '') + '</span>' +
                '</div>' +
                '<button class="num-step-btn" data-num-delta="' + escapeHtml(el.step || 1) + '" data-el-id="' + escapeHtml(el.id) + '" aria-label="Increase">+</button>' +
              '</div>' +
              '<div class="progress-track"><div class="progress-fill ' + (done ? 'done' : 'indigo') + '" style="width:' + pct + '%"></div></div>' +
            '</div>';
        } else {

          const timerState = activeTimers[el.id] || { running: false, elapsedSec: 0 };
          const totalSec = timerState.elapsedSec + (timerState.running && timerState.startedAt ? Math.floor((Date.now() - timerState.startedAt) / 1000) : 0);
          const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
          const secs = String(totalSec % 60).padStart(2, '0');
          const logged = Number(entry.value || 0);
          const pct = Math.round(ratio * 100);
          controlHtml =
            '<div class="num-wrap">' +
              '<div class="timer-box">' +
                '<div>' +
                  '<div class="timer-clock tabular" id="tclock-' + escapeHtml(el.id) + '">' + mins + ':' + secs + '</div>' +
                  '<div class="timer-sub tabular">Logged: <strong>' + logged + '</strong> / ' + escapeHtml(el.target) + ' ' + escapeHtml(el.unit || 'min') + '</div>' +
                '</div>' +
                '<div class="timer-btns">' +
                  '<button class="btn btn-sm ' + (timerState.running ? 'btn-danger' : 'btn-primary') + '" data-timer-toggle="' + escapeHtml(el.id) + '">' + (timerState.running ? 'Pause' : 'Start') + '</button>' +
                  '<button class="btn btn-sm btn-soft" data-timer-log="' + escapeHtml(el.id) + '" title="Add elapsed timer minutes to today\'s log">+ Log</button>' +
                '</div>' +
              '</div>' +
              '<div class="num-row">' +
                '<button class="btn btn-xs btn-secondary" data-num-delta="5" data-el-id="' + escapeHtml(el.id) + '">+5 min</button>' +
                '<button class="btn btn-xs btn-secondary" data-num-delta="15" data-el-id="' + escapeHtml(el.id) + '">+15 min</button>' +
                '<button class="btn btn-xs btn-secondary" data-num-delta="-5" data-el-id="' + escapeHtml(el.id) + '">−5</button>' +
                '<span style="flex:1"></span>' +
                '<span style="font-size:11.5px;font-weight:700;color:' + (done ? 'var(--emerald)' : 'var(--text-muted)') + ';" class="tabular">' + pct + '%</span>' +
              '</div>' +
              '<div class="progress-track"><div class="progress-fill ' + (done ? 'done' : 'amber') + '" style="width:' + pct + '%"></div></div>' +
            '</div>';
        }

        const dotsHtml = weekDates.map(wd => {
          const wEntry = getEntry(topic, wd, state.user.id, el.id);
          const wDone = isElDone(el, wEntry);
          const wPart = !wDone && elProgressRatio(el, wEntry) > 0;
          const lbl = DAY_LABELS[parseDate(wd).getDay()];
          return '<span class="w-dot ' + (wDone ? 'done' : (wPart ? 'partial' : '')) + ' ' + (wd === t ? 'today' : '') + '" title="' + wd + '">' + lbl + '</span>';
        }).join('');

        return (
          '<article class="el-card ' + (done ? 'completed' : '') + '">' +
            '<div class="el-head">' +
              '<div class="el-title-wrap">' +
                '<div class="el-title-row">' +
                  '<span class="el-title">' + escapeHtml(el.name) + '</span>' +
                  '<span class="el-type-badge ' + escapeHtml(el.type) + '">' + escapeHtml(el.type === 'checkbox' ? 'Check' : el.type) + '</span>' +
                  (!scheduled ? '<span class="chip" style="font-size:10px;padding:1px 6px;">Rest day</span>' : '') +
                '</div>' +
                (el.hint ? '<div class="el-hint">' + escapeHtml(el.hint) + '</div>' : '') +
              '</div>' +
              '<div class="el-actions-menu">' +
                '<button class="icon-btn" data-edit-el="' + escapeHtml(el.id) + '" title="Edit element" aria-label="Edit"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg></button>' +
                '<button class="icon-btn danger" data-del-el="' + escapeHtml(el.id) + '" title="Delete element" aria-label="Delete"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg></button>' +
              '</div>' +
            '</div>' +

            controlHtml +

            '<div class="el-note-box">' +
              '<input class="note-input" placeholder="Add a quick note (e.g. bench 65kg, 5km run)..." value="' + escapeHtml(entry.note || '') + '" data-note-input="' + escapeHtml(el.id) + '" />' +
            '</div>' +

            '<div class="el-footer">' +
              '<div class="week-dots" title="Last 7 days">' + dotsHtml + '</div>' +
              '<span style="font-size:11.5px;font-weight:700;color:' + (elStreak > 0 ? 'var(--amber)' : 'var(--text-faint)') + ';" class="tabular">' + (elStreak > 0 ? '🔥 ' + elStreak + 'd' : 'Start streak') + '</span>' +
            '</div>' +
          '</article>'
        );
      }).join('');

      return (
        '<div class="elements-toolbar">' +
          '<div class="section-title">' + escapeHtml(formatDisplayDate(dStr)) + ' Elements</div>' +
          '<button class="btn btn-primary btn-sm" id="addElementInlineBtn">+ Add Element</button>' +
        '</div>' +
        (topic.elements.length
          ? '<div class="elements-grid">' + cardsHtml + '</div>'
          : '<div class="empty-state"><div class="empty-title">No elements yet</div><div class="empty-sub">Add sessions like Morning, Evening, Food, or Cardio to start tracking.</div><button class="btn btn-primary" id="addElEmptyBtn">+ Add First Element</button></div>')
      );
    }

    function buildLeaderboardTab(topic) {
      const rows = getLeaderboard(topic, state.lbRange);
      const top = rows.slice(0, 3);
      const orderedPodium = [];
      if (top[1]) orderedPodium.push({ data: top[1], rank: 2 });
      if (top[0]) orderedPodium.push({ data: top[0], rank: 1 });
      if (top[2]) orderedPodium.push({ data: top[2], rank: 3 });

      const podiumHtml = orderedPodium.length >= 2 ? (
        '<div class="podium">' +
          orderedPodium.map(slot => {
            const m = slot.data.member;
            return (
              '<div class="podium-slot rank-' + slot.rank + '">' +
                '<span class="medal-badge medal-' + slot.rank + '">#' + slot.rank + '</span>' +
                '<span class="avatar ' + (slot.rank === 1 ? 'avatar-lg' : '') + '" style="background:' + escapeHtml(m.color) + '">' + escapeHtml(m.initials || initialsOf(m.name)) + '</span>' +
                '<div class="podium-name">' + escapeHtml(m.name) + (m.id === state.user.id ? ' (You)' : '') + '</div>' +
                '<div class="podium-pts tabular">' + slot.data.points + ' pts</div>' +
                '<div class="podium-meta">🔥 ' + slot.data.streak + 'd · ' + slot.data.avgPct + '% avg</div>' +
              '</div>'
            );
          }).join('') +
        '</div>'
      ) : '';

      const tableRows = rows.map((r, i) => {
        const rank = i + 1;
        const isMe = r.member.id === state.user.id;
        return (
          '<tr class="' + (isMe ? 'me-row' : '') + '">' +
            '<td><span class="lb-rank ' + (rank <= 3 ? 'r' + rank : '') + '">' + rank + '</span></td>' +
            '<td>' +
              '<div class="lb-member">' +
                '<span class="avatar avatar-sm" style="background:' + escapeHtml(r.member.color) + '">' + escapeHtml(r.member.initials || initialsOf(r.member.name)) + '</span>' +
                '<div>' +
                  '<div style="font-weight:700;font-size:13px;">' + escapeHtml(r.member.name) + (isMe ? ' <span class="chip chip-teal" style="font-size:10px;padding:1px 6px;">You</span>' : '') + '</div>' +
                  '<div style="font-size:11.5px;color:var(--text-muted);">' + escapeHtml(r.member.handle || '') + '</div>' +
                '</div>' +
              '</div>' +
            '</td>' +
            '<td class="tabular" style="font-weight:700;color:var(--amber);">🔥 ' + r.streak + ' days</td>' +
            '<td class="tabular">' + r.activeDays + ' / ' + (state.lbRange === 'week' ? '7' : '30') + '</td>' +
            '<td style="min-width:130px;">' +
              '<div style="display:flex;align-items:center;gap:8px;">' +
                '<div class="progress-track" style="flex:1;"><div class="progress-fill ' + (r.avgPct >= 80 ? 'done' : '') + '" style="width:' + r.avgPct + '%"></div></div>' +
                '<span class="tabular" style="font-size:12px;font-weight:700;width:34px;text-align:right;">' + r.avgPct + '%</span>' +
              '</div>' +
            '</td>' +
            '<td class="tabular" style="font-weight:800;font-size:14px;color:var(--text);">' + r.points + '</td>' +
            '<td>' +
              '<button class="btn btn-soft btn-xs" data-cheer-member="' + escapeHtml(r.member.id) + '">👏 Cheer <span class="tabular">' + r.cheers + '</span></button>' +
            '</td>' +
          '</tr>'
        );
      }).join('');

      return (
        '<div class="lb-grid">' +
          '<div class="card">' +
            '<div class="card-head">' +
              '<div>' +
                '<div class="card-title">' + (state.lbRange === 'week' ? 'Weekly' : '30-Day') + ' Community Leaderboard</div>' +
                '<div class="card-sub">10 pts per element completed · +5 perfect day bonus · streak bonus up to +20 pts</div>' +
              '</div>' +
              '<div style="display:flex;gap:6px;">' +
                '<button class="btn btn-sm ' + (state.lbRange === 'week' ? 'btn-primary' : 'btn-secondary') + '" data-lb-range="week">This Week</button>' +
                '<button class="btn btn-sm ' + (state.lbRange === 'all' ? 'btn-primary' : 'btn-secondary') + '" data-lb-range="all">Last 30 Days</button>' +
              '</div>' +
            '</div>' +
            podiumHtml +
            '<div class="lb-table-wrap">' +
              '<table class="lb-table">' +
                '<thead><tr><th>Rank</th><th>Member</th><th>Streak</th><th>Active Days</th><th>Consistency</th><th>Points</th><th>Support</th></tr></thead>' +
                '<tbody>' + tableRows + '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    function buildChatTab(topic) {
      const msgsHtml = topic.messages.map(msg => {
        if (msg.type === 'system') {
          return '<div class="msg-row system"><div class="msg-system-pill">' + escapeHtml(msg.text) + '</div></div>';
        }
        const mine = msg.memberId === state.user.id;
        const embed = msg.type === 'checkin' && msg.checkinData ? (
          '<div class="checkin-embed">' +
            '<div class="checkin-embed-head">' +
              '<span>Daily Check-In · ' + escapeHtml(msg.checkinData.pct) + '% (' + escapeHtml(msg.checkinData.done) + '/' + escapeHtml(msg.checkinData.total) + ')</span>' +
              '<span>🔥 ' + escapeHtml(msg.checkinData.streak) + 'd</span>' +
            '</div>' +
            '<div class="checkin-tags">' +
              (msg.checkinData.items || []).map(it => '<span class="checkin-tag">✓ ' + escapeHtml(it) + '</span>').join('') +
            '</div>' +
          '</div>'
        ) : '';

        const reactions = msg.reactions || {};
        const reactHtml = REACTIONS.map(emoji => {
          const users = Array.isArray(reactions[emoji]) ? reactions[emoji] : [];
          const active = users.includes(state.user.id);
          return '<button class="react-btn ' + (active ? 'active' : '') + '" data-react-msg="' + escapeHtml(msg.id) + '" data-react-emoji="' + emoji + '">' + emoji + (users.length ? ' <span class="tabular">' + users.length + '</span>' : '') + '</button>';
        }).join('');

        return (
          '<div class="msg-row ' + (mine ? 'mine' : '') + '">' +
            '<span class="avatar avatar-sm" style="background:' + escapeHtml(msg.memberColor || '#3B5BDB') + '">' + escapeHtml(msg.memberInitials || initialsOf(msg.memberName)) + '</span>' +
            '<div class="msg-body">' +
              '<div class="msg-meta">' +
                '<span class="msg-sender">' + escapeHtml(mine ? 'You' : msg.memberName) + '</span>' +
                '<span>' + escapeHtml(formatTime(msg.ts)) + '</span>' +
              '</div>' +
              '<div class="msg-bubble">' +
                '<div>' + escapeHtml(msg.text) + '</div>' +
                embed +
              '</div>' +
              '<div class="reactions-row">' + reactHtml + '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      const membersHtml = topic.members.map(m => {
        const streak = getMemberStreak(topic, m.id);
        const todayPct = getDayStats(topic, todayStr(), m.id).pct;
        return (
          '<div class="member-row">' +
            '<span class="avatar avatar-sm" style="background:' + escapeHtml(m.color) + '">' + escapeHtml(m.initials || initialsOf(m.name)) + '</span>' +
            '<div class="member-row-info">' +
              '<div class="member-row-name">' + escapeHtml(m.name) + (m.id === state.user.id ? ' (You)' : '') + '</div>' +
              '<div class="member-row-sub tabular">' + todayPct + '% today · 🔥 ' + streak + 'd</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      return (
        '<div class="chat-layout">' +
          '<div class="card chat-card">' +
            '<div class="card-head" style="padding:12px 18px;">' +
              '<div>' +
                '<div class="card-title">#' + escapeHtml(topic.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')) + '</div>' +
                '<div class="card-sub">Share check-ins, workouts, notes, and motivate each other</div>' +
              '</div>' +
              '<button class="btn btn-soft btn-xs" id="chatShareCheckinBtn">Post Today\'s Progress</button>' +
            '</div>' +
            '<div class="chat-messages" id="chatMessagesBox">' + msgsHtml + '</div>' +
            '<div class="chat-composer">' +
              '<div class="chat-shortcuts">' +
                '<button class="btn btn-xs btn-secondary" data-quick-msg="Crushed today\'s session! Who\'s up next? 💪">💪 Session done</button>' +
                '<button class="btn btn-xs btn-secondary" data-quick-msg="Need some accountability today — checking in soon! 🎯">🎯 Accountability</button>' +
                '<button class="btn btn-xs btn-secondary" data-quick-msg="Great consistency everyone, keep those streaks alive! 🔥">🔥 Cheer team</button>' +
              '</div>' +
              '<form class="chat-input-row" id="chatForm">' +
                '<input class="chat-input" id="chatInput" placeholder="Write a message to ' + escapeHtml(topic.name) + '..." maxlength="500" autocomplete="off" />' +
                '<button type="submit" class="btn btn-primary">Send</button>' +
              '</form>' +
            '</div>' +
          '</div>' +

          '<div class="card">' +
            '<div class="card-head" style="padding:12px 16px;">' +
              '<div class="card-title">Members (' + topic.members.length + ')</div>' +
              '<button class="btn btn-xs btn-soft" id="sideInviteBtn">+ Invite</button>' +
            '</div>' +
            '<div class="card-body" style="padding:14px 16px;">' +
              '<div class="members-panel-list">' + membersHtml + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    function buildAnalyticsTab(topic) {
      const dates28 = getRecentDates(28);
      const dates7 = getRecentDates(7);
      const dates84 = getRecentDates(84);

      let perfectDays = 0;
      let totalSumPct = 0;
      dates28.forEach(d => {
        const ds = getDayStats(topic, d, state.user.id);
        totalSumPct += ds.pct;
        if (ds.total > 0 && ds.done === ds.total) perfectDays++;
      });
      const avg28 = Math.round(totalSumPct / 28);
      const streak = getMemberStreak(topic, state.user.id);

      let totalDoneEl = 0;
      dates28.forEach(d => { totalDoneEl += getDayStats(topic, d, state.user.id).done; });

      const hmCells = dates84.map(d => {
        const pct = getDayStats(topic, d, state.user.id).pct;
        const lvl = pct === 0 ? '' : pct < 35 ? 'hm-1' : pct < 70 ? 'hm-2' : pct < 100 ? 'hm-3' : 'hm-4';
        return '<div class="hm-cell ' + lvl + '" title="' + d + ': ' + pct + '%"></div>';
      }).join('');

      const barsHtml = dates7.map(d => {
        const pct = getDayStats(topic, d, state.user.id).pct;
        const lbl = DAY_NAMES[parseDate(d).getDay()];
        return (
          '<div class="bar-col">' +
            '<div class="bar-val tabular">' + pct + '%</div>' +
            '<div class="bar-fill" style="height:' + Math.max(4, pct * 1.1) + 'px;background:' + (pct === 100 ? '#10B981' : (topic.color || '#3B5BDB')) + ';"></div>' +
            '<div class="bar-lbl">' + lbl + '</div>' +
          '</div>'
        );
      }).join('');

      const consHtml = topic.elements.map(el => {
        let doneCnt = 0;
        let schedCnt = 0;
        dates28.forEach(d => {
          if (isScheduledOn(el, d)) {
            schedCnt++;
            if (isElDone(el, getEntry(topic, d, state.user.id, el.id))) doneCnt++;
          }
        });
        const rate = schedCnt ? Math.round((doneCnt / schedCnt) * 100) : 0;
        return (
          '<div>' +
            '<div class="cons-row-head">' +
              '<span>' + escapeHtml(el.name) + '</span>' +
              '<span class="tabular" style="color:var(--text-muted);">' + doneCnt + '/' + schedCnt + ' days (' + rate + '%)</span>' +
            '</div>' +
            '<div class="progress-track"><div class="progress-fill ' + (rate >= 80 ? 'done' : '') + '" style="width:' + rate + '%"></div></div>' +
          '</div>'
        );
      }).join('');

      return (
        '<div class="kpi-row">' +
          '<div class="kpi-card"><div class="kpi-lbl">28-Day Average</div><div class="kpi-val tabular">' + avg28 + '%</div><div class="kpi-sub">Your daily consistency</div></div>' +
          '<div class="kpi-card"><div class="kpi-lbl">Current Streak</div><div class="kpi-val tabular">🔥 ' + streak + 'd</div><div class="kpi-sub">Consecutive active days</div></div>' +
          '<div class="kpi-card"><div class="kpi-lbl">Perfect Days</div><div class="kpi-val tabular">' + perfectDays + '</div><div class="kpi-sub">100% completed (28d)</div></div>' +
          '<div class="kpi-card"><div class="kpi-lbl">Total Check-Ins</div><div class="kpi-val tabular">' + totalDoneEl + '</div><div class="kpi-sub">Elements logged (28d)</div></div>' +
        '</div>' +

        '<div class="analytics-grid">' +
          '<div class="card analytics-full">' +
            '<div class="card-head"><div><div class="card-title">12-Week Activity Heatmap</div><div class="card-sub">Every square represents one day of progress in ' + escapeHtml(topic.name) + '</div></div></div>' +
            '<div class="card-body">' +
              '<div class="heatmap-scroll"><div class="heatmap-grid">' + hmCells + '</div></div>' +
              '<div style="display:flex;align-items:center;gap:6px;margin-top:10px;font-size:11px;color:var(--text-muted);">' +
                '<span>Less</span>' +
                '<span class="hm-cell"></span><span class="hm-cell hm-1"></span><span class="hm-cell hm-2"></span><span class="hm-cell hm-3"></span><span class="hm-cell hm-4"></span>' +
                '<span>More</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="card">' +
            '<div class="card-head"><div class="card-title">Last 7 Days Completion</div></div>' +
            '<div class="card-body"><div class="bar-chart">' + barsHtml + '</div></div>' +
          '</div>' +

          '<div class="card">' +
            '<div class="card-head"><div class="card-title">Element Breakdown (28 Days)</div></div>' +
            '<div class="card-body"><div class="consistency-list">' + (consHtml || '<div style="color:var(--text-muted);">No elements yet.</div>') + '</div></div>' +
          '</div>' +
        '</div>'
      );
    }

    function bindMainEvents(topic, dStr) {
      document.querySelectorAll('[data-tab]').forEach(btn => {
        btn.onclick = () => {
          state.activeTab = btn.dataset.tab;
          saveState();
          renderMainContent();
        };
      });

      const shareHero = document.getElementById('shareCheckinHeroBtn');
      if (shareHero) shareHero.onclick = () => postCheckinToChat(topic, dStr);

      const settingsBtn = document.getElementById('topicSettingsBtn');
      if (settingsBtn) settingsBtn.onclick = () => openTopicSettings(topic);

      const prevBtn = document.getElementById('prevDateBtn');
      if (prevBtn) prevBtn.onclick = () => { state.selectedDate = addDays(dStr, -1); renderMainContent(); };

      const nextBtn = document.getElementById('nextDateBtn');
      if (nextBtn) nextBtn.onclick = () => { state.selectedDate = addDays(dStr, 1); renderMainContent(); };

      const dp = document.getElementById('datePickerInput');
      if (dp) dp.onchange = () => { if (dp.value) { state.selectedDate = dp.value; renderMainContent(); } };

      const addInline = document.getElementById('addElementInlineBtn');
      if (addInline) addInline.onclick = () => openElementModal(null);

      const addEmpty = document.getElementById('addElEmptyBtn');
      if (addEmpty) addEmpty.onclick = () => openElementModal(null);

      document.querySelectorAll('[data-toggle-el]').forEach(btn => {
        btn.onclick = () => {
          const elId = btn.dataset.toggleEl;
          const entry = ensureEntry(topic, dStr, state.user.id, elId);
          entry.done = !entry.done;
          entry.value = entry.done ? 1 : 0;
          entry.updatedAt = Date.now();
          saveState();
          maybePushLog(topic, dStr);
          renderAll();
          if (entry.done) {
            const ds = getDayStats(topic, dStr, state.user.id);
            if (ds.done === ds.total && ds.total > 0) showToast('🎉 Perfect day! 100% completed (+5 bonus pts)!');
          }
        };
      });

      document.querySelectorAll('[data-num-delta]').forEach(btn => {
        btn.onclick = () => {
          const elId = btn.dataset.elId;
          const el = topic.elements.find(e => e.id === elId);
          if (!el) return;
          const delta = parseFloat(btn.dataset.numDelta);
          const entry = ensureEntry(topic, dStr, state.user.id, elId);
          const next = Math.max(0, Math.round((Number(entry.value || 0) + delta) * 100) / 100);
          entry.value = next;
          entry.done = next >= Number(el.target || 1);
          entry.updatedAt = Date.now();
          saveState();
          maybePushLog(topic, dStr);
          renderAll();
        };
      });

      document.querySelectorAll('[data-num-input]').forEach(inp => {
        inp.onchange = () => {
          const elId = inp.dataset.numInput;
          const el = topic.elements.find(e => e.id === elId);
          if (!el) return;
          const val = Math.max(0, parseFloat(inp.value) || 0);
          const entry = ensureEntry(topic, dStr, state.user.id, elId);
          entry.value = val;
          entry.done = val >= Number(el.target || 1);
          entry.updatedAt = Date.now();
          saveState();
          maybePushLog(topic, dStr);
          renderAll();
        };
      });

      document.querySelectorAll('[data-note-input]').forEach(inp => {
        inp.oninput = () => {
          const entry = ensureEntry(topic, dStr, state.user.id, inp.dataset.noteInput);
          entry.note = inp.value;
          entry.updatedAt = Date.now();
          saveState();
        };
        inp.onblur = () => maybePushLog(topic, dStr);
      });

      document.querySelectorAll('[data-timer-toggle]').forEach(btn => {
        btn.onclick = () => toggleTimer(btn.dataset.timerToggle);
      });
      document.querySelectorAll('[data-timer-log]').forEach(btn => {
        btn.onclick = () => logTimerMinutes(topic, dStr, btn.dataset.timerLog);
      });

      document.querySelectorAll('[data-edit-el]').forEach(btn => {
        btn.onclick = () => openElementModal(btn.dataset.editEl);
      });
      document.querySelectorAll('[data-del-el]').forEach(btn => {
        btn.onclick = () => {
          const el = topic.elements.find(e => e.id === btn.dataset.delEl);
          if (!el) return;
          if (!confirm('Remove "' + el.name + '" from ' + topic.name + '?')) return;
          topic.elements = topic.elements.filter(e => e.id !== el.id);
          saveState();
          maybePushTopicMeta(topic);
          renderAll();
          showToast('Element removed');
        };
      });

      document.querySelectorAll('[data-lb-range]').forEach(btn => {
        btn.onclick = () => { state.lbRange = btn.dataset.lbRange; renderMainContent(); };
      });
      document.querySelectorAll('[data-cheer-member]').forEach(btn => {
        btn.onclick = () => {
          const m = topic.members.find(x => x.id === btn.dataset.cheerMember);
          if (!m) return;
          m.cheersReceived = (m.cheersReceived || 0) + 1;
          saveState();
          renderMainContent();
          showToast('👏 You cheered ' + m.name + '!');
        };
      });

      const chatForm = document.getElementById('chatForm');
      if (chatForm) {
        chatForm.onsubmit = (e) => {
          e.preventDefault();
          const input = document.getElementById('chatInput');
          const txt = input.value.trim();
          if (!txt) return;
          addChatMessage(topic, { type: 'text', text: txt });
          input.value = '';
        };
      }
      document.querySelectorAll('[data-quick-msg]').forEach(btn => {
        btn.onclick = () => addChatMessage(topic, { type: 'text', text: btn.dataset.quickMsg });
      });
      const chatShareBtn = document.getElementById('chatShareCheckinBtn');
      if (chatShareBtn) chatShareBtn.onclick = () => postCheckinToChat(topic, todayStr());
      const sideInvite = document.getElementById('sideInviteBtn');
      if (sideInvite) sideInvite.onclick = () => openInviteModal(topic);

      document.querySelectorAll('[data-react-msg]').forEach(btn => {
        btn.onclick = () => {
          const msg = topic.messages.find(m => m.id === btn.dataset.reactMsg);
          if (!msg) return;
          if (!msg.reactions) msg.reactions = {};
          const em = btn.dataset.reactEmoji;
          if (!Array.isArray(msg.reactions[em])) msg.reactions[em] = [];
          const idx = msg.reactions[em].indexOf(state.user.id);
          if (idx >= 0) msg.reactions[em].splice(idx, 1);
          else msg.reactions[em].push(state.user.id);
          saveState();
          maybePushMessage(topic, msg);
          renderMainContent();
        };
      });
    }

    function toggleTimer(elId) {
      if (!activeTimers[elId]) activeTimers[elId] = { running: false, elapsedSec: 0, startedAt: null };
      const t = activeTimers[elId];
      if (t.running) {
        t.elapsedSec += Math.floor((Date.now() - t.startedAt) / 1000);
        t.running = false;
        t.startedAt = null;
      } else {
        t.running = true;
        t.startedAt = Date.now();
        ensureTimerTicker();
      }
      renderMainContent();
    }

    function ensureTimerTicker() {
      if (timerInterval) return;
      timerInterval = setInterval(() => {
        let anyRunning = false;
        Object.keys(activeTimers).forEach(elId => {
          const t = activeTimers[elId];
          if (t.running) {
            anyRunning = true;
            const totalSec = t.elapsedSec + Math.floor((Date.now() - t.startedAt) / 1000);
            const clock = document.getElementById('tclock-' + elId);
            if (clock) {
              clock.textContent = String(Math.floor(totalSec / 60)).padStart(2, '0') + ':' + String(totalSec % 60).padStart(2, '0');
            }
          }
        });
        if (!anyRunning) {
          clearInterval(timerInterval);
          timerInterval = null;
        }
      }, 1000);
    }

    function logTimerMinutes(topic, dStr, elId) {
      const t = activeTimers[elId];
      if (!t) { showToast('Start the timer first or use +5/+15 min buttons'); return; }
      const totalSec = t.elapsedSec + (t.running && t.startedAt ? Math.floor((Date.now() - t.startedAt) / 1000) : 0);
      const mins = Math.max(1, Math.round(totalSec / 60));
      if (totalSec < 5) { showToast('Let the timer run a few seconds first!'); return; }
      const el = topic.elements.find(e => e.id === elId);
      if (!el) return;
      const entry = ensureEntry(topic, dStr, state.user.id, elId);
      entry.value = Number(entry.value || 0) + mins;
      entry.done = entry.value >= Number(el.target || 1);
      entry.updatedAt = Date.now();
      activeTimers[elId] = { running: false, elapsedSec: 0, startedAt: null };
      saveState();
      maybePushLog(topic, dStr);
      renderAll();
      showToast('Logged +' + mins + ' min to ' + el.name);
    }

    function addChatMessage(topic, payload) {
      const msg = {
        id: uid('msg'),
        memberId: state.user.id,
        memberName: state.user.name,
        memberColor: state.user.color,
        memberInitials: state.user.initials || initialsOf(state.user.name),
        type: payload.type || 'text',
        text: payload.text,
        checkinData: payload.checkinData || null,
        reactions: {},
        ts: Date.now()
      };
      topic.messages.push(msg);
      saveState();
      maybePushMessage(topic, msg);
      renderAll();
    }

    function postCheckinToChat(topic, dStr) {
      const ds = getDayStats(topic, dStr, state.user.id);
      const items = [];
      topic.elements.forEach(el => {
        const e = getEntry(topic, dStr, state.user.id, el.id);
        if (isElDone(el, e)) {
          items.push(el.type === 'checkbox' ? el.name : el.name + ' (' + e.value + (el.unit ? ' ' + el.unit : '') + ')');
        }
      });
      if (!items.length) {
        showToast('Complete at least 1 element before posting a check-in!');
        return;
      }
      const streak = getMemberStreak(topic, state.user.id);
      addChatMessage(topic, {
        type: 'checkin',
        text: 'Check-in for ' + formatDisplayDate(dStr) + ' — staying consistent!',
        checkinData: { pct: ds.pct, done: ds.done, total: ds.total, streak, items }
      });
      state.activeTab = 'chat';
      renderAll();
      showToast('Posted check-in to group chat!');
    }

    function openModal(id) {
      document.getElementById(id).classList.add('open');
    }
    function closeModal(id) {
      document.getElementById(id).classList.remove('open');
    }
    document.querySelectorAll('[data-close]').forEach(btn => {
      btn.onclick = () => closeModal(btn.dataset.close);
    });
    document.querySelectorAll('.modal-backdrop').forEach(bd => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) bd.classList.remove('open');
      });
    });

    function openCreateTopicModal() {
      document.getElementById('ctName').value = '';
      document.getElementById('ctDesc').value = '';
      document.getElementById('ctCategory').value = 'Fitness';
      ctSelectedColor = COLORS[0];
      ctSelectedIcon = 'dumbbell';
      draftElements = TEMPLATES.gym.elements.map(e => ({ ...e, days: [0,1,2,3,4,5,6] }));
      renderCtPickers();
      renderDraftElements();
      openModal('createTopicModal');
    }

    function renderCtPickers() {
      document.getElementById('ctColorPicker').innerHTML = COLORS.map(c =>
        '<button type="button" class="color-swatch ' + (c === ctSelectedColor ? 'active' : '') + '" style="background:' + c + '" data-ct-color="' + c + '" aria-label="Color ' + c + '"></button>'
      ).join('');
      document.querySelectorAll('[data-ct-color]').forEach(b => {
        b.onclick = () => { ctSelectedColor = b.dataset.ctColor; renderCtPickers(); };
      });
      document.getElementById('ctIconPicker').innerHTML = Object.keys(ICONS).map(k =>
        '<button type="button" class="icon-swatch ' + (k === ctSelectedIcon ? 'active' : '') + '" data-ct-icon="' + k + '" aria-label="Icon ' + k + '">' + ICONS[k] + '</button>'
      ).join('');
      document.querySelectorAll('[data-ct-icon]').forEach(b => {
        b.onclick = () => { ctSelectedIcon = b.dataset.ctIcon; renderCtPickers(); };
      });
    }

    function renderDraftElements() {
      const box = document.getElementById('ctDraftElements');
      if (!draftElements.length) {
        box.innerHTML = '<div style="font-size:12px;color:var(--text-muted);padding:6px 0;">No elements added yet — add at least one below.</div>';
        return;
      }
      box.innerHTML = draftElements.map((el, idx) =>
        '<div class="draft-el-row">' +
          '<div><strong>' + escapeHtml(el.name) + '</strong> <span class="el-type-badge ' + escapeHtml(el.type) + '">' + escapeHtml(el.type) + '</span>' +
          (el.type !== 'checkbox' ? ' <span style="color:var(--text-muted);">· Goal: ' + escapeHtml(el.target) + ' ' + escapeHtml(el.unit || '') + '</span>' : '') + '</div>' +
          '<button type="button" class="icon-btn danger" data-rm-draft="' + idx + '" aria-label="Remove">×</button>' +
        '</div>'
      ).join('');
      box.querySelectorAll('[data-rm-draft]').forEach(b => {
        b.onclick = () => { draftElements.splice(Number(b.dataset.rmDraft), 1); renderDraftElements(); };
      });
    }

    document.querySelectorAll('[data-tpl]').forEach(btn => {
      btn.onclick = () => {
        const tpl = TEMPLATES[btn.dataset.tpl];
        if (!tpl) return;
        document.getElementById('ctName').value = tpl.name;
        document.getElementById('ctCategory').value = tpl.category;
        document.getElementById('ctDesc').value = tpl.desc;
        ctSelectedColor = tpl.color;
        ctSelectedIcon = tpl.icon;
        draftElements = tpl.elements.map(e => ({ ...e, days: [0,1,2,3,4,5,6] }));
        renderCtPickers();
        renderDraftElements();
        showToast('Loaded "' + tpl.name + '" template');
      };
    });

    document.getElementById('ctElType').onchange = (e) => {
      const show = e.target.value !== 'checkbox';
      document.getElementById('ctElTargetRow').style.display = show ? 'grid' : 'none';
      if (e.target.value === 'timer') {
        document.getElementById('ctElTarget').value = 30;
        document.getElementById('ctElUnit').value = 'min';
      } else if (e.target.value === 'number') {
        document.getElementById('ctElTarget').value = 10;
        document.getElementById('ctElUnit').value = 'reps';
      }
    };

    document.getElementById('ctAddElBtn').onclick = () => {
      const name = document.getElementById('ctElName').value.trim();
      if (!name) { showToast('Enter an element name first'); return; }
      const type = document.getElementById('ctElType').value;
      const target = type === 'checkbox' ? 1 : Math.max(1, parseFloat(document.getElementById('ctElTarget').value) || 30);
      const unit = type === 'checkbox' ? '' : (document.getElementById('ctElUnit').value.trim() || (type === 'timer' ? 'min' : ''));
      draftElements.push({ name, type, target, unit, step: type === 'timer' ? 5 : 1, hint: '', days: [0,1,2,3,4,5,6] });
      document.getElementById('ctElName').value = '';
      renderDraftElements();
    };

    document.getElementById('saveCreateTopicBtn').onclick = () => {
      const name = document.getElementById('ctName').value.trim();
      if (!name) { showToast('Please enter a topic name'); return; }
      if (!draftElements.length) { showToast('Add at least one element to track'); return; }
      const topic = {
        id: uid('topic'),
        code: makeCode(name),
        name,
        category: document.getElementById('ctCategory').value,
        description: document.getElementById('ctDesc').value.trim(),
        icon: ctSelectedIcon,
        color: ctSelectedColor,
        createdBy: { id: state.user.id, name: state.user.name },
        createdAt: Date.now(),
        elements: draftElements.map(e => ({ ...e, id: uid('el') })),
        members: [{ ...state.user, joinedAt: Date.now(), cheersReceived: 0 }],
        logs: {},
        messages: [
          {
            id: uid('msg'), memberId: 'system', memberName: 'System', type: 'system',
            text: state.user.name + ' created ' + name + '. Share your invite link to bring your community together!',
            reactions: {}, ts: Date.now()
          }
        ]
      };
      state.topics.unshift(topic);
      state.activeTopicId = topic.id;
      state.activeTab = 'track';
      saveState();
      maybePushFullTopic(topic);
      closeModal('createTopicModal');
      closeMobileSidebar();
      renderAll();
      showToast('Created "' + name + '"! Share the invite link anytime.');
    };

    function openElementModal(elId) {
      const topic = getActiveTopic();
      if (!topic) return;
      const existing = elId ? topic.elements.find(e => e.id === elId) : null;
      document.getElementById('emTitle').textContent = existing ? 'Edit Element' : 'Add Element';
      document.getElementById('emId').value = existing ? existing.id : '';
      document.getElementById('emName').value = existing ? existing.name : '';
      document.getElementById('emType').value = existing ? existing.type : 'checkbox';
      document.getElementById('emTarget').value = existing ? (existing.target || 30) : 30;
      document.getElementById('emUnit').value = existing ? (existing.unit || '') : 'min';
      document.getElementById('emStep').value = existing ? (existing.step || 5) : 5;
      document.getElementById('emHint').value = existing ? (existing.hint || '') : '';
      emSelectedDays = existing && Array.isArray(existing.days) ? [...existing.days] : [0,1,2,3,4,5,6];
      document.getElementById('emNumericFields').style.display = (existing && existing.type !== 'checkbox') ? 'grid' : 'none';
      renderEmDays();
      openModal('elementModal');
    }

    function renderEmDays() {
      document.getElementById('emDaysPicker').innerHTML = DAY_NAMES.map((d, idx) =>
        '<button type="button" class="day-pill ' + (emSelectedDays.includes(idx) ? 'active' : '') + '" data-em-day="' + idx + '">' + d + '</button>'
      ).join('');
      document.querySelectorAll('[data-em-day]').forEach(btn => {
        btn.onclick = () => {
          const i = Number(btn.dataset.emDay);
          if (emSelectedDays.includes(i)) {
            if (emSelectedDays.length > 1) emSelectedDays = emSelectedDays.filter(x => x !== i);
          } else emSelectedDays.push(i);
          renderEmDays();
        };
      });
    }

    document.getElementById('emType').onchange = (e) => {
      const show = e.target.value !== 'checkbox';
      document.getElementById('emNumericFields').style.display = show ? 'grid' : 'none';
      if (e.target.value === 'timer' && !document.getElementById('emUnit').value) {
        document.getElementById('emUnit').value = 'min';
      }
    };

    document.getElementById('saveElementBtn').onclick = () => {
      const topic = getActiveTopic();
      if (!topic) return;
      const name = document.getElementById('emName').value.trim();
      if (!name) { showToast('Enter an element name'); return; }
      const id = document.getElementById('emId').value;
      const type = document.getElementById('emType').value;
      const target = type === 'checkbox' ? 1 : Math.max(1, parseFloat(document.getElementById('emTarget').value) || 30);
      const unit = type === 'checkbox' ? '' : (document.getElementById('emUnit').value.trim() || (type === 'timer' ? 'min' : ''));
      const step = Math.max(0.5, parseFloat(document.getElementById('emStep').value) || 1);
      const hint = document.getElementById('emHint').value.trim();

      if (id) {
        const el = topic.elements.find(e => e.id === id);
        if (el) Object.assign(el, { name, type, target, unit, step, hint, days: [...emSelectedDays] });
        showToast('Element updated');
      } else {
        topic.elements.push({ id: uid('el'), name, type, target, unit, step, hint, days: [...emSelectedDays] });
        showToast('Added "' + name + '"');
      }
      saveState();
      maybePushTopicMeta(topic);
      closeModal('elementModal');
      renderAll();
    };

    function buildInviteUrl(topic) {
      const payload = {
        v: 1,
        code: topic.code,
        name: topic.name,
        category: topic.category,
        description: topic.description,
        icon: topic.icon,
        color: topic.color,
        createdBy: topic.createdBy,
        elements: topic.elements
      };
      const base = window.location.href.split('#')[0].split('?')[0];
      return base + '#invite=' + encodeBase64Url(payload);
    }

    function openInviteModal(topic) {
      if (!topic) return;
      const url = buildInviteUrl(topic);
      document.getElementById('invCodeVal').textContent = topic.code;
      document.getElementById('invLinkText').textContent = url;
      const shareText = 'Join my "' + topic.name + '" community progress tracker on ProTrack! Track daily elements, compete on the leaderboard & chat together.\n\nInvite code: ' + topic.code + '\nLink: ' + url;

      document.getElementById('copyInvCodeBtn').onclick = () => copyText(topic.code, 'Invite code copied!');
      document.getElementById('copyInvLinkBtn').onclick = () => copyText(url, 'Invite link copied!');
      document.getElementById('copyInvMsgBtn').onclick = () => copyText(shareText, 'Invite message copied!');
      document.getElementById('waShareBtn').href = 'https://wa.me/?text=' + encodeURIComponent(shareText);
      document.getElementById('mailShareBtn').href = 'mailto:?subject=' + encodeURIComponent('Join ' + topic.name + ' on ProTrack') + '&body=' + encodeURIComponent(shareText);

      openModal('inviteModal');
    }

    function parseInviteInput(raw) {
      const str = (raw || '').trim();
      if (!str) return null;
      const hashIdx = str.indexOf('#invite=');
      if (hashIdx >= 0) {
        const token = str.slice(hashIdx + 8).split(/[&\s]/)[0];
        try { return { kind: 'payload', data: decodeBase64Url(token) }; } catch (e) { return null; }
      }
      if (/^[A-Z0-9]{2,6}-[A-Z0-9]{3,6}$/i.test(str)) {
        return { kind: 'code', code: str.toUpperCase() };
      }
      try {
        return { kind: 'payload', data: decodeBase64Url(str) };
      } catch (e) {
        return null;
      }
    }

    function showInvitePreview(data) {
      pendingInviteTopic = data;
      document.getElementById('ipTitle').textContent = 'Join "' + data.name + '"';
      document.getElementById('ipSubtitle').textContent = (data.createdBy && data.createdBy.name ? 'Invited by ' + data.createdBy.name + ' · ' : '') + 'Code ' + (data.code || '');
      document.getElementById('ipJoinName').value = state.user.name || '';
      const els = (data.elements || []).map(e => '<span class="chip">' + escapeHtml(e.name) + '</span>').join(' ');
      document.getElementById('ipTopicCard').innerHTML =
        '<div style="border:1px solid var(--border);border-radius:12px;padding:14px;background:var(--bg);display:flex;gap:12px;align-items:flex-start;">' +
          '<span class="topic-icon" style="background:' + escapeHtml(data.color || '#3B5BDB') + '">' + (ICONS[data.icon] || ICONS.target) + '</span>' +
          '<div style="flex:1;min-width:0;">' +
            '<div style="font-weight:700;font-size:15px;">' + escapeHtml(data.name) + '</div>' +
            '<div style="font-size:12.5px;color:var(--text-secondary);margin:3px 0 8px;">' + escapeHtml(data.description || 'Track daily progress together!') + '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:5px;">' + els + '</div>' +
          '</div>' +
        '</div>';
      openModal('invitePreviewModal');
    }

    document.getElementById('submitJoinBtn').onclick = async () => {
      const parsed = parseInviteInput(document.getElementById('joinInput').value);
      if (!parsed) {
        showToast('Paste a valid #invite= link or invite code');
        return;
      }
      if (parsed.kind === 'payload') {
        closeModal('joinModal');
        showInvitePreview(parsed.data);
        return;
      }

      const localMatch = state.topics.find(t => (t.code || '').toUpperCase() === parsed.code);
      if (localMatch) {
        state.activeTopicId = localMatch.id;
        closeModal('joinModal');
        renderAll();
        showToast('Switched to ' + localMatch.name);
        return;
      }
      if (state.sync.firebaseUrl) {
        try {
          const remote = await fetchRemoteTopic(parsed.code);
          if (remote && remote.name) {
            closeModal('joinModal');
            showInvitePreview(remote);
            return;
          }
        } catch (e) {  }
      }
      showToast('Code not found locally. Ask for the full #invite= link or connect Firebase Sync.');
    };

    document.getElementById('confirmJoinInviteBtn').onclick = () => {
      if (!pendingInviteTopic) return;
      const newName = document.getElementById('ipJoinName').value.trim();
      if (newName) {
        state.user.name = newName;
        state.user.initials = initialsOf(newName);
        if (!state.user.handle) state.user.handle = '@' + newName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14);
      }
      const pIdxJoin = state.profiles.findIndex(p => p.id === state.user.id);
      if (pIdxJoin >= 0) state.profiles[pIdxJoin] = { ...state.user };

      const existing = state.topics.find(t => t.code === pendingInviteTopic.code);
      if (existing) {
        if (!existing.members.find(m => m.id === state.user.id)) {
          existing.members.push({ ...state.user, joinedAt: Date.now(), cheersReceived: 0 });
        }
        state.activeTopicId = existing.id;
      } else {
        const joined = {
          id: pendingInviteTopic.id || uid('topic'),
          code: pendingInviteTopic.code || makeCode(pendingInviteTopic.name),
          name: pendingInviteTopic.name,
          category: pendingInviteTopic.category || 'Fitness',
          description: pendingInviteTopic.description || '',
          icon: pendingInviteTopic.icon || 'target',
          color: pendingInviteTopic.color || '#3B5BDB',
          createdBy: pendingInviteTopic.createdBy || { id: 'host', name: 'Host' },
          createdAt: pendingInviteTopic.createdAt || Date.now(),
          elements: (pendingInviteTopic.elements || []).map(e => ({ ...e, id: e.id || uid('el') })),
          members: Array.isArray(pendingInviteTopic.members) ? [...pendingInviteTopic.members] : [],
          logs: pendingInviteTopic.logs || {},
          messages: Array.isArray(pendingInviteTopic.messages) ? [...pendingInviteTopic.messages] : []
        };
        if (pendingInviteTopic.createdBy && pendingInviteTopic.createdBy.id && !joined.members.find(m => m.id === pendingInviteTopic.createdBy.id)) {
          joined.members.push({
            id: pendingInviteTopic.createdBy.id,
            name: pendingInviteTopic.createdBy.name,
            handle: '@' + pendingInviteTopic.createdBy.name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12),
            color: '#4F46E5',
            initials: initialsOf(pendingInviteTopic.createdBy.name),
            joinedAt: joined.createdAt,
            cheersReceived: 0
          });
        }
        if (!joined.members.find(m => m.id === state.user.id)) {
          joined.members.push({ ...state.user, joinedAt: Date.now(), cheersReceived: 0 });
        }
        joined.messages.push({
          id: uid('msg'), memberId: 'system', memberName: 'System', type: 'system',
          text: state.user.name + ' joined the community via invite link!',
          reactions: {}, ts: Date.now()
        });
        state.topics.unshift(joined);
        state.activeTopicId = joined.id;
        maybePushFullTopic(joined);
      }

      if (window.location.hash && window.location.hash.startsWith('#invite=')) {
        try { history.replaceState(null, '', window.location.href.split('#')[0]); } catch (e) {}
      }
      pendingInviteTopic = null;
      saveState();
      closeModal('invitePreviewModal');
      renderAll();
      showToast('Welcome to the community!');
    };

    function setProfileModalTab(tab) {
      document.querySelectorAll('[data-pm-tab]').forEach(b => b.classList.toggle('active', b.dataset.pmTab === tab));
      document.getElementById('pmPaneSwitch').style.display = tab === 'switch' ? 'flex' : 'none';
      document.getElementById('pmPaneEdit').style.display = tab === 'edit' ? 'flex' : 'none';
      document.getElementById('pmPaneNew').style.display = tab === 'new' ? 'flex' : 'none';
      document.getElementById('saveProfileBtn').style.display = tab === 'edit' ? '' : 'none';
      document.getElementById('createProfileBtn').style.display = tab === 'new' ? '' : 'none';
      if (tab === 'switch') renderProfileSwitchList();
      if (tab === 'edit') {
        document.getElementById('pfName').value = state.user.name;
        document.getElementById('pfHandle').value = state.user.handle || '';
        pfSelectedColor = state.user.color || COLORS[0];
        renderPfColors();
      }
      if (tab === 'new') {
        document.getElementById('npName').value = '';
        document.getElementById('npHandle').value = '';
        npSelectedColor = COLORS[(state.profiles.length) % COLORS.length];
        renderNpColors();
      }
    }

    function openProfileModal(initialTab) {
      normalizeProfiles(state);
      setProfileModalTab(initialTab || 'switch');
      openModal('profileModal');
    }

    function renderProfileSwitchList() {
      const list = document.getElementById('profileSwitchList');
      list.innerHTML = state.profiles.map(p => {
        const active = p.id === state.user.id;
        return (
          '<div class="profile-switch-item ' + (active ? 'active' : '') + '" data-switch-profile="' + escapeHtml(p.id) + '">' +
            '<span class="avatar" style="background:' + escapeHtml(p.color || COLORS[0]) + '">' + escapeHtml(p.initials || initialsOf(p.name)) + '</span>' +
            '<div style="flex:1;min-width:0;">' +
              '<div style="font-weight:700;font-size:13.5px;display:flex;align-items:center;gap:6px;">' +
                escapeHtml(p.name) +
                (active ? '<span class="chip chip-teal" style="font-size:10px;padding:1px 7px;">Active</span>' : '') +
              '</div>' +
              '<div style="font-size:11.5px;color:var(--text-muted);">' + escapeHtml(p.handle || '@member') + '</div>' +
            '</div>' +
            (!active && state.profiles.length > 1
              ? '<button type="button" class="icon-btn danger" data-del-profile="' + escapeHtml(p.id) + '" title="Remove profile" aria-label="Remove profile"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg></button>'
              : '') +
          '</div>'
        );
      }).join('');

      list.querySelectorAll('[data-switch-profile]').forEach(row => {
        row.onclick = (e) => {
          if (e.target.closest('[data-del-profile]')) return;
          const pid = row.dataset.switchProfile;
          const target = state.profiles.find(p => p.id === pid);
          if (!target) return;
          state.activeProfileId = target.id;
          state.user = { ...target };
          saveState();
          closeModal('profileModal');
          renderAll();
          showToast('Switched profile to ' + target.name);
        };
      });
      list.querySelectorAll('[data-del-profile]').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const pid = btn.dataset.delProfile;
          const target = state.profiles.find(p => p.id === pid);
          if (!target || state.profiles.length <= 1) return;
          if (!confirm('Remove profile "' + target.name + '" from this browser?')) return;
          state.profiles = state.profiles.filter(p => p.id !== pid);
          saveState();
          renderProfileSwitchList();
          showToast('Removed profile "' + target.name + '"');
        };
      });
    }

    function renderPfColors() {
      document.getElementById('pfColorPicker').innerHTML = COLORS.map(c =>
        '<button type="button" class="color-swatch ' + (c === pfSelectedColor ? 'active' : '') + '" style="background:' + c + '" data-pf-color="' + c + '" aria-label="Color ' + c + '"></button>'
      ).join('');
      document.querySelectorAll('[data-pf-color]').forEach(b => {
        b.onclick = () => { pfSelectedColor = b.dataset.pfColor; renderPfColors(); };
      });
    }

    function renderNpColors() {
      document.getElementById('npColorPicker').innerHTML = COLORS.map(c =>
        '<button type="button" class="color-swatch ' + (c === npSelectedColor ? 'active' : '') + '" style="background:' + c + '" data-np-color="' + c + '" aria-label="Color ' + c + '"></button>'
      ).join('');
      document.querySelectorAll('[data-np-color]').forEach(b => {
        b.onclick = () => { npSelectedColor = b.dataset.npColor; renderNpColors(); };
      });
    }

    document.querySelectorAll('[data-pm-tab]').forEach(btn => {
      btn.onclick = () => setProfileModalTab(btn.dataset.pmTab);
    });
    document.getElementById('pmGoNewBtn').onclick = () => setProfileModalTab('new');

    document.getElementById('saveProfileBtn').onclick = () => {
      const name = document.getElementById('pfName').value.trim();
      if (!name) { showToast('Display name cannot be empty'); return; }
      let handle = document.getElementById('pfHandle').value.trim();
      if (handle && !handle.startsWith('@')) handle = '@' + handle;
      state.user.name = name;
      state.user.handle = handle || '@' + name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14);
      state.user.color = pfSelectedColor;
      state.user.initials = initialsOf(name);
      const pIdx = state.profiles.findIndex(p => p.id === state.user.id);
      if (pIdx >= 0) state.profiles[pIdx] = { ...state.user };
      else state.profiles.push({ ...state.user });
      state.topics.forEach(t => {
        const m = t.members.find(x => x.id === state.user.id);
        if (m) Object.assign(m, { name: state.user.name, handle: state.user.handle, color: state.user.color, initials: state.user.initials });
      });
      saveState();
      closeModal('profileModal');
      renderAll();
      showToast('Profile saved');
    };

    document.getElementById('createProfileBtn').onclick = () => {
      const name = document.getElementById('npName').value.trim();
      if (!name) { showToast('Enter a name for the new profile'); return; }
      let handle = document.getElementById('npHandle').value.trim();
      if (handle && !handle.startsWith('@')) handle = '@' + handle;
      const profile = {
        id: uid('u'),
        name,
        handle: handle || '@' + name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14),
        color: npSelectedColor,
        initials: initialsOf(name)
      };
      normalizeProfiles(state);
      state.profiles.push(profile);
      state.activeProfileId = profile.id;
      state.user = { ...profile };

      const joinAll = document.getElementById('npJoinAllTopics').checked;
      const targetTopics = joinAll ? state.topics : (getActiveTopic() ? [getActiveTopic()] : []);
      targetTopics.forEach(t => {
        if (!t.members.find(m => m.id === profile.id)) {
          t.members.push({ ...profile, joinedAt: Date.now(), cheersReceived: 0 });
          t.messages.push({
            id: uid('msg'), memberId: 'system', memberName: 'System', type: 'system',
            text: profile.name + ' joined ' + t.name + '!',
            reactions: {}, ts: Date.now()
          });
          maybePushFullTopic(t);
        }
      });

      saveState();
      closeModal('profileModal');
      renderAll();
      showToast('Created & switched to ' + profile.name + '!');
    };

    function openTopicSettings(topic) {
      document.getElementById('tsName').value = topic.name;
      document.getElementById('tsDesc').value = topic.description || '';
      document.getElementById('tsCategory').value = topic.category || 'Fitness';
      openModal('topicSettingsModal');
    }
    document.getElementById('saveTopicSettingsBtn').onclick = () => {
      const topic = getActiveTopic();
      if (!topic) return;
      const name = document.getElementById('tsName').value.trim();
      if (!name) { showToast('Topic name is required'); return; }
      topic.name = name;
      topic.description = document.getElementById('tsDesc').value.trim();
      topic.category = document.getElementById('tsCategory').value;
      saveState();
      maybePushTopicMeta(topic);
      closeModal('topicSettingsModal');
      renderAll();
      showToast('Topic updated');
    };
    document.getElementById('deleteTopicBtn').onclick = () => {
      const topic = getActiveTopic();
      if (!topic) return;
      if (!confirm('Delete "' + topic.name + '" from your local workspace?')) return;
      state.topics = state.topics.filter(t => t.id !== topic.id);
      state.activeTopicId = state.topics[0] ? state.topics[0].id : null;
      saveState();
      closeModal('topicSettingsModal');
      renderAll();
      showToast('Topic deleted');
    };

    function cleanFbUrl(url) {
      return (url || '').trim().replace(/\/+$/, '');
    }
    function topicPath(code) {
      const base = cleanFbUrl(state.sync.firebaseUrl);
      const room = (state.sync.roomId || 'protrack-main').replace(/[^a-zA-Z0-9_-]/g, '');
      return base + '/protrack/' + room + '/topics/' + encodeURIComponent(code) + '.json';
    }
    async function fetchRemoteTopic(code) {
      const res = await fetch(topicPath(code));
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    }
    async function maybePushFullTopic(topic) {
      if (!state.sync.enabled || !state.sync.firebaseUrl) return;
      try {
        await fetch(topicPath(topic.code), {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(topic)
        });
        state.sync.status = 'synced';
        state.sync.lastSyncedAt = Date.now();
        updateSyncUI();
      } catch (e) {
        state.sync.status = 'error';
        updateSyncUI();
      }
    }
    async function maybePushTopicMeta(topic) {
      if (!state.sync.enabled || !state.sync.firebaseUrl) return;
      try {
        await fetch(topicPath(topic.code), {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: topic.name, description: topic.description, category: topic.category, elements: topic.elements })
        });
      } catch (e) {}
    }
    async function maybePushLog(topic, dateStr) {
      if (!state.sync.enabled || !state.sync.firebaseUrl) return;
      try {
        const base = topicPath(topic.code).replace(/\.json$/, '');
        const payload = (topic.logs[dateStr] && topic.logs[dateStr][state.user.id]) || {};
        await fetch(base + '/logs/' + dateStr + '/' + encodeURIComponent(state.user.id) + '.json', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        await fetch(base + '/members/' + encodeURIComponent(state.user.id) + '.json', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...state.user, joinedAt: Date.now(), cheersReceived: (topic.members.find(m => m.id === state.user.id) || {}).cheersReceived || 0 })
        });
        state.sync.status = 'synced';
        state.sync.lastSyncedAt = Date.now();
        updateSyncUI();
      } catch (e) {
        state.sync.status = 'error';
        updateSyncUI();
      }
    }
    async function maybePushMessage(topic, msg) {
      if (!state.sync.enabled || !state.sync.firebaseUrl) return;
      try {
        const base = topicPath(topic.code).replace(/\.json$/, '');
        await fetch(base + '/messages/' + encodeURIComponent(msg.id) + '.json', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(msg)
        });
      } catch (e) {}
    }
    async function syncTopicNow(topic) {
      if (!topic || !state.sync.firebaseUrl) { showToast('Enter a Firebase Realtime DB URL first'); return; }
      state.sync.status = 'syncing';
      updateSyncUI();
      try {
        const remote = await fetchRemoteTopic(topic.code);
        if (!remote) {
          await maybePushFullTopic(topic);
          showToast('Uploaded "' + topic.name + '" to Firebase!');
          return;
        }

        const remoteMembers = Array.isArray(remote.members) ? remote.members : Object.values(remote.members || {});
        remoteMembers.forEach(rm => {
          if (!rm || !rm.id) return;
          const idx = topic.members.findIndex(m => m.id === rm.id);
          if (idx === -1) topic.members.push(rm);
          else if (rm.id !== state.user.id) topic.members[idx] = { ...topic.members[idx], ...rm };
        });

        if (remote.logs) {
          Object.keys(remote.logs).forEach(d => {
            if (!topic.logs[d]) topic.logs[d] = {};
            Object.keys(remote.logs[d] || {}).forEach(mid => {
              if (!topic.logs[d][mid]) topic.logs[d][mid] = {};
              Object.keys(remote.logs[d][mid] || {}).forEach(eid => {
                const re = remote.logs[d][mid][eid];
                const le = topic.logs[d][mid][eid];
                if (!le || (re.updatedAt || 0) > (le.updatedAt || 0)) topic.logs[d][mid][eid] = re;
              });
            });
          });
        }

        const remoteMsgs = Array.isArray(remote.messages) ? remote.messages : Object.values(remote.messages || {});
        remoteMsgs.forEach(rm => {
          if (!rm || !rm.id) return;
          const idx = topic.messages.findIndex(m => m.id === rm.id);
          if (idx === -1) topic.messages.push(rm);
        });
        topic.messages.sort((a, b) => (a.ts || 0) - (b.ts || 0));
        state.sync.status = 'synced';
        state.sync.lastSyncedAt = Date.now();
        saveState();
        renderAll();
        showToast('Synced "' + topic.name + '"!');
      } catch (e) {
        state.sync.status = 'error';
        updateSyncUI();
        showToast('Sync failed — check Firebase URL and read/write rules');
      }
    }

    function updateSyncUI() {
      const dot = document.getElementById('syncDot');
      const lbl = document.getElementById('syncLabel');
      dot.className = 'sync-dot';
      if (!state.sync.enabled || !state.sync.firebaseUrl) {
        lbl.textContent = 'Local Mode · GitHub Sync';
      } else if (state.sync.status === 'synced') {
        dot.classList.add('synced');
        lbl.textContent = 'Live Sync Connected';
      } else if (state.sync.status === 'syncing') {
        dot.classList.add('syncing');
        lbl.textContent = 'Syncing...';
      } else if (state.sync.status === 'error') {
        dot.classList.add('error');
        lbl.textContent = 'Sync Error — Check Setup';
      } else {
        lbl.textContent = 'Sync Ready';
      }
    }

    function startSyncPolling() {
      if (syncPollTimer) clearInterval(syncPollTimer);
      if (state.sync.enabled && state.sync.firebaseUrl) {
        syncPollTimer = setInterval(() => {
          const topic = getActiveTopic();
          if (topic && document.visibilityState === 'visible') syncTopicNow(topic);
        }, 15000);
      }
    }

    document.getElementById('openSyncBtn').onclick = () => {
      document.getElementById('syncFbUrl').value = state.sync.firebaseUrl || '';
      document.getElementById('syncRoom').value = state.sync.roomId || 'protrack-main';
      document.getElementById('syncEnabled').checked = Boolean(state.sync.enabled);
      openModal('syncModal');
    };
    document.getElementById('saveSyncBtn').onclick = () => {
      state.sync.firebaseUrl = cleanFbUrl(document.getElementById('syncFbUrl').value);
      state.sync.roomId = document.getElementById('syncRoom').value.trim() || 'protrack-main';
      state.sync.enabled = document.getElementById('syncEnabled').checked && Boolean(state.sync.firebaseUrl);
      saveState();
      updateSyncUI();
      startSyncPolling();
      if (state.sync.enabled) syncTopicNow(getActiveTopic());
      else showToast('Saved in Local Mode');
    };
    document.getElementById('syncNowBtn').onclick = () => syncTopicNow(getActiveTopic());

    document.getElementById('exportJsonBtn').onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'protrack-backup-' + todayStr() + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      showToast('Backup downloaded!');
    };
    document.getElementById('importJsonInput').onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed && parsed.topics && parsed.user) {
            normalizeProfiles(parsed);
            state = parsed;
            saveState();
            renderAll();
            closeModal('syncModal');
            showToast('Backup restored!');
          } else showToast('Invalid ProTrack JSON file');
        } catch (err) { showToast('Could not parse JSON file'); }
      };
      reader.readAsText(file);
    };
    document.getElementById('resetDemoBtn').onclick = () => {
      if (!confirm('Reset all local data back to the starter demo topics?')) return;
      state = buildDemoState();
      saveState();
      closeModal('syncModal');
      renderAll();
      showToast('Reset to demo workspace');
    };

    function closeMobileSidebar() {
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('mobileBackdrop').classList.remove('open');
    }
    document.getElementById('menuBtn').onclick = () => {
      document.getElementById('sidebar').classList.add('open');
      document.getElementById('mobileBackdrop').classList.add('open');
    };
    document.getElementById('sidebarCloseBtn').onclick = closeMobileSidebar;
    document.getElementById('mobileBackdrop').onclick = closeMobileSidebar;

    document.getElementById('topicList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-select-topic]');
      if (!btn) return;
      state.activeTopicId = btn.dataset.selectTopic;
      state.selectedDate = todayStr();
      saveState();
      closeMobileSidebar();
      renderAll();
    });

    document.getElementById('openCreateTopicBtn').onclick = () => { closeMobileSidebar(); openCreateTopicModal(); };
    document.getElementById('openJoinBtn').onclick = () => { closeMobileSidebar(); document.getElementById('joinInput').value = ''; openModal('joinModal'); };
    document.getElementById('openProfileBtn').onclick = () => { closeMobileSidebar(); openProfileModal('switch'); };
    document.getElementById('quickNewProfileBtn').onclick = () => { closeMobileSidebar(); openProfileModal('new'); };
    document.getElementById('topbarAddElBtn').onclick = () => openElementModal(null);
    document.getElementById('topbarInviteBtn').onclick = () => openInviteModal(getActiveTopic());

    renderAll();
    startSyncPolling();

    if (window.location.hash && window.location.hash.startsWith('#invite=')) {
      const parsed = parseInviteInput(window.location.hash);
      if (parsed && parsed.kind === 'payload') {
        setTimeout(() => showInvitePreview(parsed.data), 180);
      }
    }
  })();
