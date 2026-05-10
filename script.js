/* ============================================================
   script.js — LifeFix AI
   Beginner-friendly, heavily commented JavaScript
   ============================================================ */

/* ── 1. GOAL DATABASE ─────────────────────────────────────────
   We store pre-written plans for common goals.
   Each goal entry contains:
     - tasks        : daily actions the user should do
     - motivation   : encouraging quotes / reminders
     - tips         : advice on tracking progress
   ──────────────────────────────────────────────────────────── */
const goalDatabase = {

  fitness: {
    keywords: ['fitness', 'exercise', 'gym', 'workout', 'weight', 'run', 'jog', 'muscle', 'body', 'health', 'active'],
    tasks: [
      'Walk briskly for 30 minutes every morning',
      'Drink at least 8 glasses of water daily',
      'Sleep before 11 PM and wake at 6 AM',
      'Exercise (cardio or weights) 4× per week',
      'Avoid processed food & sugary drinks',
      'Do a 10-minute stretch before bed',
    ],
    motivation: [
      '"The body achieves what the mind believes." — Start small, stay consistent.',
      'Every workout is a promise kept to yourself. Missing one is fine; never miss two.',
      'Progress, not perfection. A 20-minute walk still beats no walk at all.',
    ],
    tips: [
      'Log your workouts in a notebook or app each day',
      'Take weekly photos from the same angle — visual proof inspires',
      'Set a measurable 4-week target (e.g. run 5 km non-stop)',
      'Find a workout buddy — accountability doubles results',
    ],
  },

  reading: {
    keywords: ['read', 'book', 'books', 'reading', 'library', 'literature', 'novel', 'knowledge'],
    tasks: [
      'Read for at least 20 minutes before bed each night',
      'Carry a book (or e-reader) everywhere you go',
      'Set a monthly goal: finish 2 books this month',
      'Take short notes or highlights on key ideas',
      'Replace 30 minutes of social media with reading',
      'Visit the library or browse e-books weekly',
    ],
    motivation: [
      '"A reader lives a thousand lives." — Every page is a new experience.',
      'One chapter a day is 365 chapters a year — that\'s over 10 books!',
      'Don\'t like a book after 50 pages? Put it down and choose another.',
    ],
    tips: [
      'Track books on Goodreads or a simple spreadsheet',
      'Write a one-paragraph summary after each book',
      'Share what you\'re reading with a friend — teaching cements learning',
      'Re-read your highlights once a week to retain information',
    ],
  },

  skill: {
    keywords: ['skill', 'learn', 'course', 'study', 'code', 'coding', 'programming', 'language', 'design', 'music', 'instrument'],
    tasks: [
      'Dedicate 45–60 minutes of focused practice daily',
      'Follow a structured online course or tutorial',
      'Build a small project or exercise each week',
      'Join a community (Discord, Reddit, Meetup) in that field',
      'Review yesterday\'s notes for 10 minutes before each session',
      'Teach someone else what you\'ve learned this week',
    ],
    motivation: [
      '"An expert was once a beginner." — Every master started at zero.',
      'The first 20 hours of learning anything are the hardest. Push through.',
      'Small daily improvements compound into massive long-term results.',
    ],
    tips: [
      'Track hours practised in a simple log or app like Toggl',
      'Define a milestone project that proves your new skill',
      'Record yourself or review your work weekly to spot improvement',
      'Celebrate small wins — finished a chapter? Treat yourself!',
    ],
  },

  mindfulness: {
    keywords: ['stress', 'anxiety', 'meditat', 'mindful', 'calm', 'relax', 'mental', 'peace', 'breathe', 'breath', 'yoga'],
    tasks: [
      'Meditate for 10 minutes each morning (use Insight Timer or YouTube)',
      'Write 3 things you\'re grateful for in a journal every night',
      'Take a 5-minute "no-screen" break every 90 minutes',
      'Go for a 20-minute walk in nature at least 3× per week',
      'Practise 4-7-8 breathing when you feel overwhelmed',
      'Turn off non-essential notifications by 9 PM',
    ],
    motivation: [
      '"You can\'t calm the storm, so stop trying. Calm yourself." — Timber Hawkeye',
      'Stress is not a sign of weakness — it\'s a signal to pause and breathe.',
      'Each mindful breath is a small reset for your entire nervous system.',
    ],
    tips: [
      'Log your mood (1–10) each morning and evening to spot patterns',
      'Notice which situations trigger most stress and plan ahead',
      'A consistent sleep schedule reduces baseline anxiety significantly',
      'Monthly: review your journal entries to celebrate emotional growth',
    ],
  },

  nutrition: {
    keywords: ['eat', 'diet', 'food', 'nutrition', 'healthy eating', 'weight loss', 'vegan', 'vegetarian', 'meal', 'cook', 'cooking'],
    tasks: [
      'Eat 5 servings of vegetables and fruit daily',
      'Meal-prep lunches for the week every Sunday',
      'Drink water first thing in the morning before coffee',
      'Swap one processed snack with nuts, fruit, or yoghurt',
      'Stop eating 2 hours before bedtime',
      'Read nutrition labels when shopping',
    ],
    motivation: [
      '"Let food be thy medicine." — Small swaps add up to big changes over time.',
      'You don\'t need to eat perfectly — 80% healthy choices is a great goal.',
      'Cooking your own meals is the single most powerful nutrition habit.',
    ],
    tips: [
      'Take a photo of every meal for one week — awareness changes behaviour',
      'Track calories or macros for just 14 days to understand your baseline',
      'Shop with a list and avoid the supermarket when hungry',
      'Celebrate 1 month of consistent healthy meals with a special dinner out!',
    ],
  },

  // ── Generic / fallback plan ──
  general: {
    tasks: [
      'Break your goal into 3 smaller sub-goals',
      'Spend 30 minutes daily working toward your goal',
      'Tell a friend or mentor about your goal for accountability',
      'Review your progress each Sunday evening',
      'Remove one distraction that prevents daily progress',
      'Celebrate every small win along the way',
    ],
    motivation: [
      '"A goal without a plan is just a wish." — Start planning today.',
      'Discipline is choosing your future self over your present comfort.',
      'Every single day you show up, you\'re ahead of who you were yesterday.',
    ],
    tips: [
      'Write your goal somewhere visible (phone wallpaper, sticky note)',
      'Track a simple daily habit — even a checkbox builds momentum',
      'Review your "why" every Monday to stay motivated',
      'Share weekly updates in a notebook or with a friend',
    ],
  },
};


/* ── 2. STATE VARIABLES ───────────────────────────────────────
   These hold data that changes while the user uses the app.
   ──────────────────────────────────────────────────────────── */
let currentTasks = [];   // tasks shown in the checklist
let streakDays    = 0;   // number of consecutive days user checked all tasks


/* ── 3. HELPER: match goal text to a database entry ──────────
   We check if the user's input contains any keyword.
   If no keyword matches, we fall back to the general plan.
   ──────────────────────────────────────────────────────────── */
function matchGoal(userInput) {
  const lower = userInput.toLowerCase();

  for (const [key, data] of Object.entries(goalDatabase)) {
    if (key === 'general') continue; // skip fallback during loop
    if (data.keywords && data.keywords.some(kw => lower.includes(kw))) {
      return data;
    }
  }
  return goalDatabase.general; // no keyword matched — use generic plan
}


/* ── 4. FILL GOAL FROM CHIP CLICK ────────────────────────────
   Called when user clicks one of the quick-pick chips.
   ──────────────────────────────────────────────────────────── */
function fillGoal(text) {
  document.getElementById('goalInput').value = text;
  document.getElementById('goalInput').focus();
}


/* ── 5. GENERATE PLAN — MAIN FUNCTION ────────────────────────
   Triggered by the "Generate Plan" button.
   ──────────────────────────────────────────────────────────── */
function generatePlan() {
  // --- a) Get the user's input ---
  const input   = document.getElementById('goalInput');
  const userGoal = input.value.trim();

  // Guard: don't proceed with an empty input
  if (!userGoal) {
    input.focus();
    input.style.borderColor = '#f55';
    setTimeout(() => (input.style.borderColor = ''), 1500);
    return;
  }

  // --- b) Show the response section with loading spinner ---
  const responseSection = document.getElementById('responseSection');
  const loader          = document.getElementById('loader');
  const planContent     = document.getElementById('planContent');

  responseSection.style.display = 'block';
  loader.style.display           = 'flex';
  planContent.style.display      = 'none';

  // Smooth-scroll to the response area
  responseSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Disable button while "AI is thinking"
  const btn = document.getElementById('generateBtn');
  btn.disabled = true;

  // --- c) Simulate AI thinking delay (1.8 seconds) ---
  setTimeout(() => {
    // Match goal to our database
    const plan = matchGoal(userGoal);

    // Populate the UI
    renderPlan(plan, userGoal);

    // Hide loader, show content
    loader.style.display       = 'none';
    planContent.style.display  = 'block';

    // Re-enable button
    btn.disabled = false;

    // Also populate the progress checklist
    currentTasks = plan.tasks;
    renderChecklist(currentTasks);

  }, 1800);
}


/* ── 6. RENDER PLAN INTO THE DOM ─────────────────────────────
   Takes the matched plan object and fills in the HTML elements.
   ──────────────────────────────────────────────────────────── */
function renderPlan(plan, userGoal) {

  // Goal recap banner
  document.getElementById('goalBanner').innerHTML =
    `<strong>🎯 Your Goal:</strong> "${userGoal}"`;

  // --- Daily Tasks ---
  const taskList = document.getElementById('dailyTasks');
  taskList.innerHTML = ''; // clear any previous content
  plan.tasks.forEach(task => {
    const li = document.createElement('li');
    li.textContent = task;
    taskList.appendChild(li);
  });

  // --- Motivational Suggestions ---
  const motList = document.getElementById('motivationList');
  motList.innerHTML = '';
  plan.motivation.forEach(quote => {
    const div = document.createElement('div');
    div.className = 'motivation-item';
    div.textContent = quote;
    motList.appendChild(div);
  });

  // --- Progress Tips ---
  const tipsList = document.getElementById('progressTips');
  tipsList.innerHTML = '';
  plan.tips.forEach(tip => {
    const li = document.createElement('li');
    li.textContent = tip;
    tipsList.appendChild(li);
  });
}


/* ── 7. RENDER CHECKLIST IN PROGRESS TRACKER ─────────────────
   Creates interactive checkboxes for every task in the plan.
   ──────────────────────────────────────────────────────────── */
function renderChecklist(tasks) {
  const empty    = document.getElementById('checklistEmpty');
  const list     = document.getElementById('checklist');

  // Hide "empty state" message
  empty.style.display = 'none';
  list.innerHTML = '';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'checklist__item';
    li.dataset.index = index; // store task index for toggling

    li.innerHTML = `
      <div class="checklist__checkbox"></div>
      <span class="checklist__text">${task}</span>
    `;

    // Toggle done state when clicked
    li.addEventListener('click', () => toggleTask(li));

    list.appendChild(li);
  });

  // Update the progress counter stats
  updateProgressStats();
}


/* ── 8. TOGGLE A CHECKLIST ITEM ──────────────────────────────
   Marks a task as done / undone and updates progress stats.
   ──────────────────────────────────────────────────────────── */
function toggleTask(item) {
  item.classList.toggle('done');
  updateProgressStats();
}


/* ── 9. UPDATE PROGRESS STATISTICS ──────────────────────────
   Counts completed tasks and updates the streak bar + progress bar.
   ──────────────────────────────────────────────────────────── */
function updateProgressStats() {
  const allItems  = document.querySelectorAll('.checklist__item');
  const total     = allItems.length;
  const completed = document.querySelectorAll('.checklist__item.done').length;
  const pct       = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Update counter numbers
  document.getElementById('completedCount').textContent = completed;
  document.getElementById('totalCount').textContent     = total;

  // Update progress bar width
  document.getElementById('progressBarFill').style.width = pct + '%';
  document.getElementById('progressPct').textContent     = pct + '%';

  // If all tasks done, increment streak (simplified demo logic)
  if (total > 0 && completed === total) {
    streakDays++;
    document.getElementById('streakDays').textContent = streakDays;
    showConfetti(); // little celebration!
  }
}


/* ── 10. CONFETTI CELEBRATION ────────────────────────────────
   A lightweight CSS-only confetti burst when all tasks are done.
   ──────────────────────────────────────────────────────────── */
function showConfetti() {
  // Create 30 confetti dots and scatter them
  for (let i = 0; i < 30; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position: fixed;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: ${randomColor()};
      left: ${Math.random() * 100}vw;
      top: -10px;
      z-index: 9999;
      pointer-events: none;
      animation: confettiFall ${1 + Math.random() * 2}s ease forwards;
    `;
    document.body.appendChild(dot);
    // Remove dot from DOM after animation finishes
    setTimeout(() => dot.remove(), 3000);
  }

  // Inject the keyframe animation once into a <style> tag
  if (!document.getElementById('confettiStyle')) {
    const style = document.createElement('style');
    style.id = 'confettiStyle';
    style.textContent = `
      @keyframes confettiFall {
        to { transform: translateY(110vh) rotate(720deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}

function randomColor() {
  const colors = ['#7c6ef5','#3ecfcf','#f5c842','#ff6b6b','#6bcb77','#f08030'];
  return colors[Math.floor(Math.random() * colors.length)];
}


/* ── 11. ENTER KEY SUPPORT ───────────────────────────────────
   Pressing Enter in the input field triggers plan generation.
   ──────────────────────────────────────────────────────────── */
document.getElementById('goalInput').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') generatePlan();
});
