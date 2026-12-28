import { useMemo, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import {
  ArrowRight, ArrowUpRight, BarChart3, BookOpen, CalendarDays,
  Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Circle, Clock3,
  GraduationCap, LayoutDashboard, ListTodo, MapPin, Menu, Search, Sparkles, X,
} from 'lucide-react';
import { Link, Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import NotFound from '@/pages/not-found';
import path from 'path';

const queryClient = new QueryClient();

type Course = {
  id: string; code: string; title: string; instructor: string; room: string;
  days: string; time: string; grade: string; progress: number; tint: string; mark: string;
};
type Assignment = {
  id: string; title: string; course: string; due: string; dueLabel: string;
  status: 'In progress' | 'Not started' | 'Completed'; priority: 'High' | 'Medium' | 'Low';
};

const courses: Course[] = [
  { id: 'econ', code: 'ECON 204', title: 'Principles of Economics', instructor: 'Dr. Lena Morales', room: 'North Hall · 204', days: 'Mon, Wed', time: '9:30 – 10:45 AM', grade: 'A−', progress: 72, tint: 'mint', mark: 'E' },
  { id: 'bio', code: 'BIOL 118', title: 'Ecology & Evolution', instructor: 'Prof. Marcus Chen', room: 'Life Sciences · 310', days: 'Tue, Thu', time: '11:00 AM – 12:15 PM', grade: 'B+', progress: 64, tint: 'peach', mark: 'B' },
  { id: 'lit', code: 'ENGL 231', title: 'Stories of the American West', instructor: 'Dr. June Calloway', room: 'Hawthorne · 16', days: 'Mon, Wed, Fri', time: '1:00 – 1:50 PM', grade: 'A', progress: 81, tint: 'lavender', mark: 'L' },
  { id: 'stats', code: 'STAT 210', title: 'Statistics in Practice', instructor: 'Prof. Nina Patel', room: 'Weston Center · 118', days: 'Tue, Thu', time: '2:30 – 3:45 PM', grade: 'B', progress: 58, tint: 'butter', mark: 'S' },
];

const startingAssignments: Assignment[] = [
  { id: 'a1', title: 'Market structures problem set', course: 'ECON 204', due: '2025-10-21', dueLabel: 'Tue, Oct 21', status: 'In progress', priority: 'High' },
  { id: 'a2', title: 'Field notes: campus biodiversity', course: 'BIOL 118', due: '2025-10-22', dueLabel: 'Wed, Oct 22', status: 'Not started', priority: 'Medium' },
  { id: 'a3', title: 'Close reading — “The Open Range”', course: 'ENGL 231', due: '2025-10-24', dueLabel: 'Fri, Oct 24', status: 'In progress', priority: 'Medium' },
  { id: 'a4', title: 'Sampling distributions worksheet', course: 'STAT 210', due: '2025-10-27', dueLabel: 'Mon, Oct 27', status: 'Not started', priority: 'Low' },
  { id: 'a5', title: 'Chapter 6 reflection', course: 'ECON 204', due: '2025-10-17', dueLabel: 'Fri, Oct 17', status: 'Completed', priority: 'Low' },
];

const schedule = [
  { day: 'Monday', short: 'Mon', date: '20', classes: [
    { time: '9:30 AM', end: '10:45', course: 'Principles of Economics', code: 'ECON 204', room: 'North Hall · 204', tint: 'mint' },
    { time: '1:00 PM', end: '1:50', course: 'Stories of the American West', code: 'ENGL 231', room: 'Hawthorne · 16', tint: 'lavender' },
  ] },
  { day: 'Tuesday', short: 'Tue', date: '21', classes: [
    { time: '11:00 AM', end: '12:15', course: 'Ecology & Evolution', code: 'BIOL 118', room: 'Life Sciences · 310', tint: 'peach' },
    { time: '2:30 PM', end: '3:45', course: 'Statistics in Practice', code: 'STAT 210', room: 'Weston Center · 118', tint: 'butter' },
  ] },
  { day: 'Wednesday', short: 'Wed', date: '22', classes: [
    { time: '9:30 AM', end: '10:45', course: 'Principles of Economics', code: 'ECON 204', room: 'North Hall · 204', tint: 'mint' },
    { time: '1:00 PM', end: '1:50', course: 'Stories of the American West', code: 'ENGL 231', room: 'Hawthorne · 16', tint: 'lavender' },
  ] },
  { day: 'Thursday', short: 'Thu', date: '23', classes: [
    { time: '11:00 AM', end: '12:15', course: 'Ecology & Evolution', code: 'BIOL 118', room: 'Life Sciences · 310', tint: 'peach' },
    { time: '2:30 PM', end: '3:45', course: 'Statistics in Practice', code: 'STAT 210', room: 'Weston Center · 118', tint: 'butter' },
  ] },
  { day: 'Friday', short: 'Fri', date: '24', classes: [
    { time: '1:00 PM', end: '1:50', course: 'Stories of the American West', code: 'ENGL 231', room: 'Hawthorne · 16', tint: 'lavender' },
  ] },
];

const navItems = [
  { href: '/', label: 'Overview', icon: LayoutDashboard },
  { href: '/courses', label: 'My courses', icon: BookOpen },
  { href: '/assignments', label: 'Assignments', icon: ListTodo },
  { href: '/schedule', label: 'Weekly schedule', icon: CalendarDays },
];

function App() {
  const [assignments, setAssignments] = useState(startingAssignments);
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <ErrorBoundary resetKey={path}>
            <DashboardShell assignments={assignments} setAssignments={setAssignments} />
          </ErrorBoundary>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

function DashboardShell({ assignments, setAssignments }: {
  assignments: Assignment[];
  setAssignments: (value: Assignment[] | ((old: Assignment[]) => Assignment[])) => void;
}) {
  const [path] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentLabel = navItems.find((item) => item.href === path)?.label ?? 'Overview';
  const setComplete = (id: string) => setAssignments((old) => old.map((item) =>
    item.id === id ? { ...item, status: item.status === 'Completed' ? 'In progress' : 'Completed' } : item,
  ));
  return (
    <div className="app-frame">
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`} aria-label="Main navigation">
        <div className="brand-lockup">
          <div className="brand-icon"><GraduationCap size={21} strokeWidth={1.8} /></div>
          <div><span className="brand-name">fieldnotes</span><span className="brand-subtitle">CAMPUS COMPANION</span></div>
          <button className="icon-button sidebar-close" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={19} /></button>
        </div>
        <div className="semester-pill"><span className="semester-dot" /> FALL SEMESTER <ChevronDown size={13} /></div>
        <p className="sidebar-caption">YOUR SPACE</p>
        <nav className="nav-list">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link href={href} key={href} className={`nav-link ${path === href ? 'nav-active' : ''}`} onClick={() => setMobileOpen(false)} data-testid={`link-nav-${label.toLowerCase().replaceAll(' ', '-')}`}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
              {label === 'Assignments' && <span className="nav-count">{assignments.filter((item) => item.status !== 'Completed').length}</span>}
            </Link>
          ))}
        </nav>
        <div className="sidebar-spacer" />
        <section className="focus-card">
          <div className="focus-orbit"><Sparkles size={15} /></div>
          <p className="focus-kicker">A LITTLE PERSPECTIVE</p>
          <p className="focus-quote">“Small steps every day add up to big change.”</p>
          <span className="focus-author">— James Clear</span>
        </section>
        <div className="profile-block">
          <div className="avatar">AM</div>
          <div className="profile-copy"><strong>Alex Morgan</strong><span>Undergraduate · Year 2</span></div>
          <button className="profile-menu" aria-label="Student profile"><ChevronDown size={16} /></button>
        </div>
        <div className="sidebar-foot">A calmer way through the semester.</div>
      </aside>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <main className="main-panel">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={21} /></button>
          <div className="breadcrumbs"><span>FIELDNOTES</span><span className="crumb-separator">/</span><strong>{currentLabel}</strong></div>
          <div className="topbar-right">
            <span className="today-label">MONDAY, OCTOBER 20</span>
            <span className="topbar-divider" />
            <div className="top-avatar" aria-label="Alex Morgan">AM</div>
          </div>
        </header>
        <div className="page-content">
          <Switch>
            <Route path="/"><Overview assignments={assignments} setComplete={setComplete} /></Route>
            <Route path="/courses"><CoursesPage /></Route>
            <Route path="/assignments"><AssignmentsPage assignments={assignments} setComplete={setComplete} /></Route>
            <Route path="/schedule"><SchedulePage /></Route>
            <Route component={NotFound} />
          </Switch>
        </div>
      </main>
    </div>
  );
}

function PageIntro({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <div className="page-intro"><div><p className="eyebrow">{eyebrow}</p><h1 className="page-title">{title}</h1><p className="page-description">{description}</p></div>{action}</div>;
}

function Overview({ assignments, setComplete }: { assignments: Assignment[]; setComplete: (id: string) => void }) {
  const dueSoon = assignments.filter((item) => item.status !== 'Completed').slice(0, 4);
  return (
    <>
      <section className="welcome-row">
        <div className="welcome-copy">
          <p className="eyebrow">MONDAY, OCTOBER 20, 2025 <span className="eyebrow-line" /></p>
          <h1 className="welcome-title">Good morning,<br /><em>Alex.</em></h1>
          <p className="welcome-subtitle">A new week, a fresh page. Here’s what’s taking shape.</p>
          <Link href="/schedule" className="text-link">See this week <ArrowRight size={16} /></Link>
        </div>
        <div className="welcome-art" aria-label="Illustration of a bright campus courtyard">
          <div className="sun-disc" /><div className="art-cloud cloud-one" /><div className="art-cloud cloud-two" />
          <div className="hill hill-back" /><div className="hill hill-front" />
          <div className="campus-building"><div className="building-roof" /><div className="building-body"><i /><i /><i /><i /><i /></div><div className="building-door" /></div>
          <div className="tree tree-left"><i /><b /></div><div className="tree tree-right"><i /><b /></div>
          <div className="art-caption">A little room to grow.</div>
        </div>
      </section>

      <section className="stat-grid" aria-label="Semester progress">
        <StatCard label="CUMULATIVE GPA" value="3.62" note="↑ 0.08 from last term" icon={<BarChart3 size={17} />} accent="sage" />
        <StatCard label="CREDITS EARNED" value="42" note="18 credits in progress" icon={<GraduationCap size={18} />} accent="gold" />
        <StatCard label="ASSIGNMENTS DONE" value={`${assignments.filter((item) => item.status === 'Completed').length} / ${assignments.length}`} note="You’re finding your rhythm" icon={<CheckCircle2 size={17} />} accent="rose" />
        <StatCard label="WEEKLY MOMENTUM" value="4 days" note="Keep your study streak going" icon={<Sparkles size={16} />} accent="blue" />
      </section>

      <div className="content-grid">
        <section className="panel courses-panel">
          <SectionHeading eyebrow="IN YOUR CORNER" title="Your courses" link="/courses" linkLabel="All courses" />
          <div className="course-list">
            {courses.slice(0, 3).map((course) => <CourseRow key={course.id} course={course} />)}
          </div>
        </section>
        <section className="panel assignments-panel">
          <SectionHeading eyebrow="ON THE HORIZON" title="Coming up" link="/assignments" linkLabel="View all" />
          {dueSoon.length ? <div className="mini-assignment-list">
            {dueSoon.map((item) => <AssignmentMini key={item.id} item={item} onToggle={() => setComplete(item.id)} />)}
          </div> : <EmptyNote title="All caught up" text="A clear runway for your next idea." />}
        </section>
      </div>

      <section className="panel week-panel">
        <SectionHeading eyebrow="THE WEEK AHEAD" title="Your schedule" link="/schedule" linkLabel="Full schedule" />
        <div className="week-strip">
          {schedule.map((day, index) => <div className={`week-day ${index === 0 ? 'week-today' : ''}`} key={day.short}>
            <div className="week-day-head"><span>{day.short}</span><strong>{day.date}</strong></div>
            <div className="week-markers">{day.classes.map((item, i) => <i className={`marker marker-${item.tint}`} key={i} title={`${item.time} ${item.course}`} />)}</div>
            <span className="class-count">{day.classes.length} {day.classes.length === 1 ? 'class' : 'classes'}</span>
          </div>)}
        </div>
      </section>
    </>
  );
}

function StatCard({ label, value, note, icon, accent }: { label: string; value: string; note: string; icon: ReactNode; accent: string }) {
  return <article className="stat-card" data-testid={`stat-${label.toLowerCase().replaceAll(' ', '-')}`}><div className={`stat-icon stat-${accent}`}>{icon}</div><p className="stat-label">{label}</p><strong className="stat-value">{value}</strong><span className="stat-note">{note}</span></article>;
}

function SectionHeading({ eyebrow, title, link, linkLabel }: { eyebrow: string; title: string; link: string; linkLabel: string }) {
  return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div><Link href={link} className="text-link small-link">{linkLabel}<ArrowRight size={15} /></Link></div>;
}

function CourseRow({ course }: { course: Course }) {
  return <article className="course-row" data-testid={`course-row-${course.id}`}>
    <div className={`course-mark mark-${course.tint}`}>{course.mark}</div>
    <div className="course-row-main"><div className="course-row-title"><strong>{course.title}</strong><span>{course.code}</span></div><p>{course.instructor}</p><div className="course-progress"><div className="progress-track"><span style={{ width: `${course.progress}%` }} /></div><small>{course.progress}% through course</small></div></div>
    <div className="grade-badge"><span>GRADE</span><strong>{course.grade}</strong></div>
  </article>;
}

function AssignmentMini({ item, onToggle }: { item: Assignment; onToggle: () => void }) {
  return <article className="mini-assignment" data-testid={`assignment-mini-${item.id}`}>
    <button className={`task-check ${item.status === 'Completed' ? 'is-checked' : ''}`} onClick={onToggle} aria-label={item.status === 'Completed' ? `Mark ${item.title} incomplete` : `Mark ${item.title} complete`} data-testid={`button-complete-${item.id}`}>{item.status === 'Completed' && <Check size={13} />}</button>
    <div className="mini-assignment-copy"><strong className={item.status === 'Completed' ? 'completed-text' : ''}>{item.title}</strong><span>{item.course} <i /> Due {item.dueLabel}</span></div><PriorityTag priority={item.priority} />
  </article>;
}

function PriorityTag({ priority }: { priority: Assignment['priority'] }) {
  return <span className={`priority-tag priority-${priority.toLowerCase()}`}><i />{priority}</span>;
}

function EmptyNote({ title, text }: { title: string; text: string }) {
  return <div className="empty-note"><div className="empty-check"><Check size={17} /></div><strong>{title}</strong><span>{text}</span></div>;
}

function CoursesPage() {
  const [filter, setFilter] = useState('All courses');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => courses.filter((course) => (filter === 'All courses' || course.code.startsWith(filter)) && `${course.title} ${course.code} ${course.instructor}`.toLowerCase().includes(query.toLowerCase())), [filter, query]);
  return <>
    <PageIntro eyebrow="FALL SEMESTER · 2025" title="My courses" description="Four good reasons to get out of bed this semester." />
    <div className="filter-toolbar">
      <div className="filter-tabs" role="group" aria-label="Filter courses">
        {['All courses', 'ECON', 'BIOL', 'ENGL', 'STAT'].map((value) => <button key={value} onClick={() => setFilter(value)} className={`filter-tab ${filter === value ? 'filter-selected' : ''}`} aria-pressed={filter === value} data-testid={`filter-course-${value.toLowerCase().replace(' ', '-')}`}>{value}</button>)}
      </div>
      <label className="search-field"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a course" aria-label="Find a course" data-testid="input-course-search" /><kbd>⌘ K</kbd></label>
    </div>
    {filtered.length ? <div className="course-grid">{filtered.map((course, index) => <CourseCard key={course.id} course={course} index={index} />)}</div> : <div className="empty-panel"><Search size={22} /><strong>No courses found</strong><span>Try another course name or filter.</span><button className="button-secondary" onClick={() => { setQuery(''); setFilter('All courses'); }}>Clear filters</button></div>}
    <div className="semester-note"><div className="note-icon"><Sparkles size={17} /></div><p><strong>One week at a time.</strong><span>You’re currently taking 12 credits across 4 courses. Keep showing up; progress follows.</span></p><span className="credit-count">12 <small>CREDITS</small></span></div>
  </>;
}

function CourseCard({ course, index }: { course: Course; index: number }) {
  return <article className={`course-card card-${course.tint}`} style={{ animationDelay: `${index * 70}ms` }} data-testid={`card-course-${course.id}`}>
    <div className="course-card-top"><span className="course-code">{course.code}</span><div className={`course-mark mark-${course.tint}`}>{course.mark}</div></div>
    <h2>{course.title}</h2><p className="instructor-name">{course.instructor}</p>
    <div className="course-detail-line"><Clock3 size={15} /><span>{course.days} · {course.time}</span></div>
    <div className="course-detail-line"><MapPin size={15} /><span>{course.room}</span></div>
    <div className="course-card-bottom"><div className="course-progress"><div className="progress-track"><span style={{ width: `${course.progress}%` }} /></div><small>{course.progress}% complete</small></div><div className="course-grade"><span>Current grade</span><strong>{course.grade}</strong></div></div>
  </article>;
}

function AssignmentsPage({ assignments, setComplete }: { assignments: Assignment[]; setComplete: (id: string) => void }) {
  const [status, setStatus] = useState('All');
  const [course, setCourse] = useState('All courses');
  const filters = ['All', 'In progress', 'Not started', 'Completed'];
  const filtered = assignments.filter((item) => (status === 'All' || item.status === status) && (course === 'All courses' || item.course === course)).sort((a, b) => a.due.localeCompare(b.due));
  const activeCount = assignments.filter((item) => item.status !== 'Completed').length;
  return <>
    <PageIntro eyebrow="KEEP YOUR PACE" title="Assignments" description="A clear view of what’s due, what’s moving, and what you’ve finished." action={<div className="due-summary"><span className="due-summary-number">{activeCount}</span><span>still in motion<br /><small>you’ve got this</small></span></div>} />
    <div className="assignment-summary">
      <div><span className="summary-dot dot-progress" /><strong>{assignments.filter((item) => item.status === 'In progress').length}</strong><span>In progress</span></div>
      <div><span className="summary-dot dot-upcoming" /><strong>{assignments.filter((item) => item.status === 'Not started').length}</strong><span>Not started</span></div>
      <div><span className="summary-dot dot-completed" /><strong>{assignments.filter((item) => item.status === 'Completed').length}</strong><span>Completed</span></div>
    </div>
    <div className="assignment-toolbar">
      <div className="filter-tabs" role="group" aria-label="Filter assignments by status">
        {filters.map((value) => <button key={value} className={`filter-tab ${status === value ? 'filter-selected' : ''}`} onClick={() => setStatus(value)} aria-pressed={status === value} data-testid={`filter-assignment-${value.toLowerCase().replace(' ', '-')}`}>{value}<span className="filter-number">{value === 'All' ? assignments.length : assignments.filter((item) => item.status === value).length}</span></button>)}
      </div>
      <label className="select-wrap"><span className="sr-only">Filter by course</span><select value={course} onChange={(event) => setCourse(event.target.value)} aria-label="Filter by course" data-testid="select-assignment-course"><option>All courses</option>{courses.map((item) => <option key={item.id}>{item.code}</option>)}</select><ChevronDown size={15} /></label>
    </div>
    <section className="panel assignment-table-panel">
      <div className="assignment-table-head"><span>ASSIGNMENT</span><span>COURSE</span><span>DUE DATE</span><span>PRIORITY</span><span>STATUS</span><span className="sr-only">Completion</span></div>
      {filtered.length ? filtered.map((item) => <AssignmentRow key={item.id} item={item} onToggle={() => setComplete(item.id)} />) : <div className="table-empty"><CheckCircle2 size={21} /><strong>No assignments in this view</strong><span>Try a different filter to find what you’re looking for.</span></div>}
    </section>
    <p className="assignment-footnote"><Circle size={11} /> Select the circle to mark an assignment complete. You can always change it back.</p>
  </>;
}

function AssignmentRow({ item, onToggle }: { item: Assignment; onToggle: () => void }) {
  return <article className="assignment-row" data-testid={`row-assignment-${item.id}`}>
    <div className="assignment-name"><button className={`task-check ${item.status === 'Completed' ? 'is-checked' : ''}`} onClick={onToggle} aria-label={item.status === 'Completed' ? `Mark ${item.title} incomplete` : `Mark ${item.title} complete`} data-testid={`button-complete-${item.id}`}>{item.status === 'Completed' && <Check size={13} />}</button><strong className={item.status === 'Completed' ? 'completed-text' : ''}>{item.title}</strong></div>
    <span className="assignment-course">{item.course}</span><span className="assignment-date">{item.dueLabel}</span><PriorityTag priority={item.priority} /><span className={`status-pill status-${item.status.toLowerCase().replace(' ', '-')}`}>{item.status}</span>
  </article>;
}

function SchedulePage() {
  const [offset, setOffset] = useState(0);
  const [activeDay, setActiveDay] = useState(0);
  const [displayMode, setDisplayMode] = useState<'week' | 'day'>('week');
  const visibleDays = displayMode === 'week' ? schedule : [schedule[activeDay]];
  return <>
    <PageIntro eyebrow="OCTOBER 20 — 24, 2025" title="Your week, at a glance" description="Make space for the things that matter between classes." action={<button className="button-secondary week-control" onClick={() => setDisplayMode(displayMode === 'week' ? 'day' : 'week')} data-testid="button-toggle-schedule-view">{displayMode === 'week' ? 'Day view' : 'Week view'}<CalendarDays size={15} /></button>} />
    <div className="schedule-toolbar"><div className="week-picker"><button className="round-control" aria-label="Previous week" onClick={() => setOffset((n) => n - 1)} data-testid="button-previous-week"><ChevronLeft size={17} /></button><strong>{offset === 0 ? 'October 20 – 24, 2025' : offset < 0 ? 'Previous week' : 'Following week'}</strong><button className="round-control" aria-label="Next week" onClick={() => setOffset((n) => n + 1)} data-testid="button-next-week"><ChevronRight size={17} /></button></div><button className="text-link this-week" onClick={() => setOffset(0)} data-testid="button-current-week">Today <ArrowUpRight size={15} /></button></div>
    <div className={`schedule-layout ${displayMode === 'day' ? 'day-mode' : ''}`}>
      <div className="day-selector" aria-label="Choose a day">
        {schedule.map((day, index) => <button key={day.short} className={`day-select ${activeDay === index ? 'day-select-active' : ''}`} onClick={() => { setActiveDay(index); setDisplayMode('day'); }} data-testid={`button-day-${day.short.toLowerCase()}`}><span>{day.short}</span><strong>{day.date}</strong><i>{day.classes.length}</i></button>)}
      </div>
      <div className="schedule-board">
        {visibleDays.map((day) => <div className="schedule-day-column" key={day.short}>
          <div className={`schedule-day-title ${day.short === 'Mon' && offset === 0 ? 'is-today' : ''}`}><span>{day.day}</span>{day.short === 'Mon' && offset === 0 && <small>TODAY</small>}</div>
          <div className="schedule-events">{day.classes.map((item, index) => <article className={`schedule-event event-${item.tint}`} key={`${day.short}-${index}`} data-testid={`schedule-event-${day.short.toLowerCase()}-${index}`}><span className="event-time">{item.time}<i />{item.end}</span><strong>{item.course}</strong><span className="event-code">{item.code}</span><span className="event-room"><MapPin size={13} />{item.room}</span><span className="event-length">50 min</span></article>)}</div>
          <div className="day-open-slot"><span>OPEN TIME</span><p>{day.classes.length === 1 ? 'A little room for focused work.' : 'A good window for a reset.'}</p></div>
        </div>)}
      </div>
    </div>
    <section className="schedule-key"><div><span className="key-dot key-mint" />ECON 204</div><div><span className="key-dot key-peach" />BIOL 118</div><div><span className="key-dot key-lavender" />ENGL 231</div><div><span className="key-dot key-butter" />STAT 210</div><span className="schedule-key-note"><Clock3 size={14} /> All times local</span></section>
  </>;
}

export default App;