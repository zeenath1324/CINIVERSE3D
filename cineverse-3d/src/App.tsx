import { useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Float, Text } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import { Film, MapPin, Search, Ticket, UserRound, ChevronDown, Play, Star, Clock, CalendarDays, ArrowLeft, Check, X, Armchair, Sparkles, Menu } from 'lucide-react'

type Movie = { id: number; title: string; genre: string; duration: string; rating: string; language: string; poster: string; backdrop: string; description: string; tag: string }
const movies: Movie[] = [
  { id: 1, title: 'DUNE: PART TWO', genre: 'Sci-Fi / Adventure', duration: '2h 46m', rating: '8.8', language: 'English', poster: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg', description: 'A journey beyond imagination. Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.', tag: 'IMAX EXPERIENCE' },
  { id: 2, title: 'INTERSTELLAR', genre: 'Sci-Fi / Drama', duration: '2h 49m', rating: '8.7', language: 'English', poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg', description: 'Mankind was born on Earth. It was never meant to die here. A team travels beyond this galaxy to discover a future for humanity.', tag: 'CINEMA CLASSIC' },
  { id: 3, title: 'SPIDER-MAN', genre: 'Action / Adventure', duration: '2h 28m', rating: '8.2', language: 'English', poster: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj la0.jpg'.replace(' ','') , backdrop: 'https://image.tmdb.org/t/p/w1280/2vFuG6bWhtVFy6T4S2yNjfwS0x.jpg', description: 'Miles Morales swings into a multiverse of possibilities in this spectacular animated adventure.', tag: 'FAN FAVOURITE' },
  { id: 4, title: 'THE BATMAN', genre: 'Crime / Thriller', duration: '2h 56m', rating: '7.8', language: 'English', poster: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/b0PlSFdDwbyK0cf5RxwDpaOj8L.jpg', description: 'When a sadistic killer leaves a trail of clues, Batman investigates the corruption in Gotham City.', tag: 'DARK SCREENING' },
  { id: 5, title: 'AVATAR: THE WAY OF WATER', genre: 'Fantasy / Sci-Fi', duration: '3h 12m', rating: '7.6', language: 'English', poster: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg', description: 'Jake Sully and Neytiri protect their family and explore the breathtaking oceans of Pandora.', tag: '3D PREMIUM' },
  { id: 6, title: 'OPPENHEIMER', genre: 'Drama / History', duration: '3h 00m', rating: '8.3', language: 'English', poster: 'https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg', description: 'The story of J. Robert Oppenheimer and his role in the development of the atomic bomb.', tag: 'AWARD WINNER' },
]
const times = ['10:30 AM', '1:45 PM', '4:30 PM', '7:15 PM', '10:00 PM']
const occupied = new Set(['A3','A4','B7','C2','C3','C9','D5','D6','E1','E2','E8','F4','F5','G7','G8','H2','H10'])

function Seat({ position, color, selected, onClick }: { position: [number, number, number]; color: string; selected: boolean; onClick: () => void }) {
  return <group position={position} onClick={onClick}>
    <mesh position={[0, .13, 0]} castShadow><boxGeometry args={[.56,.22,.52]} /><meshStandardMaterial color={selected ? '#35d8ff' : color} metalness={.35} roughness={.38} emissive={selected ? '#087da0' : '#000000'} emissiveIntensity={selected ? .8 : 0}/></mesh>
    <mesh position={[0,.42,-.19]} castShadow><boxGeometry args={[.56,.58,.16]} /><meshStandardMaterial color={selected ? '#35d8ff' : color} metalness={.25} roughness={.42} emissive={selected ? '#087da0' : '#000000'} emissiveIntensity={selected ? .8 : 0}/></mesh>
    <mesh position={[-.34,.22,0]}><boxGeometry args={[.1,.28,.48]}/><meshStandardMaterial color="#171b29"/></mesh>
    <mesh position={[.34,.22,0]}><boxGeometry args={[.1,.28,.48]}/><meshStandardMaterial color="#171b29"/></mesh>
  </group>
}
function Theatre3D({ selected, onToggle }: { selected: string[]; onToggle: (s: string) => void }) {
  const rows = 'ABCDEFGH'.split('')
  return <div className="scene-wrap">
    <Canvas camera={{ position: [0, 8.5, 13], fov: 42 }} shadows>
      <ambientLight intensity={1.15}/><directionalLight position={[0,9,5]} intensity={2.1} castShadow/><pointLight position={[0,5,-6]} color="#3b8cff" intensity={18}/>
      <mesh position={[0,0,-7.2]}><boxGeometry args={[12,5,.35]}/><meshStandardMaterial color="#111a2d" emissive="#102b52" emissiveIntensity={.55}/></mesh>
      <mesh position={[0,2.3,-6.95]}><planeGeometry args={[9.5,3.8]}/><meshBasicMaterial color="#b8eaff"/></mesh>
      <mesh position={[0,2.3,-6.9]}><planeGeometry args={[9.2,3.5]}/><meshBasicMaterial color="#142c4a"/></mesh>
      <Text position={[0,2.3,-6.82]} fontSize={.62} color="#a7e8ff" anchorX="center" anchorY="middle">CINEVERSE</Text>
      {rows.map((row, ri) => Array.from({length:10},(_,ci)=>{
        const id = `${row}${ci+1}`, isTaken = occupied.has(id), isSelected = selected.includes(id)
        const col = isTaken ? '#414958' : ri < 2 ? '#d5a64b' : '#7b4ee8'
        return <Seat key={id} position={[(ci-4.5)*.83, .08, (ri-3.5)*.9]} color={col} selected={isSelected} onClick={()=>!isTaken && onToggle(id)}/>
      }))}
      <mesh position={[0,-.15,-1]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[12,11]}/><meshStandardMaterial color="#101522" roughness={.9}/></mesh>
      <OrbitControls enablePan={false} minDistance={9} maxDistance={20} maxPolarAngle={Math.PI/2.05} minPolarAngle={.22}/>
    </Canvas>
    <div className="scene-hint"><span><Sparkles size={13}/> Drag to rotate · Scroll to zoom</span></div>
  </div>
}

export default function App() {
  const [page,setPage] = useState<'home'|'movies'|'seats'|'checkout'|'ticket'>('home')
  const [movie,setMovie] = useState<Movie>(movies[0])
  const [search,setSearch] = useState('')
  const [genre,setGenre] = useState('All')
  const [selected,setSelected] = useState<string[]>([])
  const [showtime,setShowtime] = useState('7:15 PM')
  const [theatre,setTheatre] = useState('INOX — Phoenix Marketcity')
  const [booking,setBooking] = useState<any>(null)
  const [mobileMenu,setMobileMenu] = useState(false)
  const [city,setCity] = useState('Chennai')
  const genres = ['All','Sci-Fi','Action','Drama','Thriller','Fantasy']
  const filtered = useMemo(()=>movies.filter(m=>(genre==='All'||m.genre.toLowerCase().includes(genre.toLowerCase())) && m.title.toLowerCase().includes(search.toLowerCase())),[genre,search])
  const price = selected.reduce((sum,s)=>sum+(s.startsWith('A')||s.startsWith('B')?240: s.startsWith('C')||s.startsWith('D')?190:150),0)
  const toggleSeat = (id:string) => setSelected(old=>old.includes(id)?old.filter(x=>x!==id):old.length<8?[...old,id]:old)
  const startBooking = (m:Movie) => { setMovie(m); setSelected([]); setPage('seats'); window.scrollTo(0,0) }
  const confirmBooking = () => {
    const data={id:'CV'+Math.random().toString(36).slice(2,8).toUpperCase(),movie:movie.title,seats:selected.join(', '),showtime,theatre,total:price+35,date:new Date().toLocaleDateString('en-IN')}
    setBooking(data); localStorage.setItem('cineverse-last-booking',JSON.stringify(data)); setPage('ticket')
  }
  return <div className="app-shell">
    <header className="topbar">
      <button className="brand" onClick={()=>setPage('home')}><span className="brand-mark"><Film size={21}/></span><span>CINEVERSE<span className="brand-3d">3D</span><small>YOUR MOVIE UNIVERSE</small></span></button>
      <nav className={mobileMenu?'nav-links open':'nav-links'}>
        <button className={page==='home'?'active':''} onClick={()=>setPage('home')}>Home</button>
        <button className={page==='movies'?'active':''} onClick={()=>setPage('movies')}>Movies</button>
        <button onClick={()=>setPage('movies')}>Cinemas</button>
        <button onClick={()=>setPage('ticket')}>My tickets</button>
      </nav>
      <div className="header-actions"><button className="city-btn"><MapPin size={15}/>{city}<ChevronDown size={14}/></button><button className="profile-btn" onClick={()=>setPage('ticket')}><UserRound size={17}/></button><button className="menu-btn" onClick={()=>setMobileMenu(!mobileMenu)}><Menu/></button></div>
    </header>

    {page==='home' && <>
      <section className="hero" style={{backgroundImage:`linear-gradient(90deg,#090b12 0%,rgba(9,11,18,.91) 37%,rgba(9,11,18,.22) 100%),linear-gradient(0deg,#090b12 0%,transparent 55%),url(${movies[0].backdrop})`}}>
        <div className="hero-content">
          <div className="eyebrow"><span className="live-dot"/> NOW SHOWING IN {city.toUpperCase()}</div>
          <div className="hero-kicker">THE BIG SCREEN. REIMAGINED.</div>
          <h1>Feel every<br/><span>frame.</span></h1>
          <p className="hero-copy">Your next movie night deserves an experience beyond ordinary. Explore movies, choose your perfect seats in 3D, and let the magic begin.</p>
          <div className="hero-meta"><span><Star size={15} fill="currentColor"/> 8.8/10</span><span><Clock size={15}/> 2h 46m</span><span>SCI-FI · ADVENTURE</span></div>
          <div className="hero-buttons"><button className="primary-btn" onClick={()=>startBooking(movies[0])}><Ticket size={17}/> Book tickets</button><button className="ghost-btn" onClick={()=>setPage('movies')}><Play size={16}/> Explore movies</button></div>
          <div className="hero-foot"><span>01 / 06</span><div className="hero-progress"><i/></div><span>CURATED FOR YOU</span></div>
        </div>
        <div className="hero-side-note">CINEMA IS AN EXPERIENCE <b>— NOT JUST A SCREEN</b></div>
      </section>
      <section className="content-section">
        <div className="section-heading"><div><div className="eyebrow">HANDPICKED FOR YOUR NEXT NIGHT OUT</div><h2>Now <span>showing</span></h2></div><button className="text-link" onClick={()=>setPage('movies')}>View all movies <span>↗</span></button></div>
        <div className="movie-grid">{movies.slice(0,4).map((m,i)=><MovieCard key={m.id} movie={m} index={i} onClick={()=>startBooking(m)}/>)}</div>
      </section>
      <section className="experience-strip"><div className="experience-icon"><Sparkles/></div><div><div className="eyebrow">A NEW WAY TO PICK YOUR SEAT</div><h2>Step inside the <span>cinema.</span></h2><p>Explore an interactive 3D auditorium. Rotate your view, find your favourite spot, and book with confidence.</p></div><button className="primary-btn" onClick={()=>startBooking(movies[0])}>Explore 3D seats <span>↗</span></button></section>
    </>}

    {page==='movies' && <main className="page-container"><div className="page-title"><div className="eyebrow">FIND YOUR NEXT FAVOURITE</div><h1>Explore <span>movies</span></h1><p>Big stories. Bigger screens. Your seat is waiting.</p></div><div className="movie-tools"><div className="search-box"><Search size={17}/><input placeholder="Search movies..." value={search} onChange={e=>setSearch(e.target.value)}/></div><div className="genre-pills">{genres.map(g=><button key={g} className={genre===g?'chosen':''} onClick={()=>setGenre(g)}>{g}</button>)}</div></div><div className="movie-grid">{filtered.map((m,i)=><MovieCard key={m.id} movie={m} index={i} onClick={()=>startBooking(m)}/>)}</div>{filtered.length===0&&<p className="empty">No movies found. Try another search.</p>}</main>}

    {page==='seats' && <main className="page-container booking-page"><button className="back-link" onClick={()=>setPage('movies')}><ArrowLeft size={16}/> Back to movies</button><div className="booking-heading"><div><div className="eyebrow">YOUR CINEMA EXPERIENCE STARTS HERE</div><h1>Select your <span>seats.</span></h1><p>{movie.title} · {movie.language} · {movie.duration}</p></div><div className="step-label"><b>02</b><span>OF 03<br/>SELECT SEATS</span></div></div>
      <div className="booking-layout"><div className="theatre-panel"><div className="theatre-topline"><span><MapPin size={14}/> {theatre}</span><span>SCREEN 01 · IMAX</span></div><div className="screen-label"><div className="screen-glow"/><span>SCREEN THIS WAY</span></div><Theatre3D selected={selected} onToggle={toggleSeat}/><div className="seat-legend"><span><i className="available"/> Available</span><span><i className="chosen-seat"/> Selected</span><span><i className="occupied-seat"/> Occupied</span><span><i className="premium-seat"/> Premium</span></div><div className="seat-note">Select up to 8 seats · Tap a seat to select or remove it</div></div>
      <aside className="booking-sidebar"><div className="side-card"><div className="side-card-title">Booking details <span>01 / 03</span></div><div className="mini-movie"><img src={movie.poster} alt={movie.title}/><div><b>{movie.title}</b><small>{movie.genre}</small><small>{movie.duration} · {movie.language}</small></div></div><label className="field-label">SELECT CINEMA</label><select value={theatre} onChange={e=>setTheatre(e.target.value)}><option>INOX — Phoenix Marketcity</option><option>PVR — VR Chennai</option><option>Sathyam Cinemas — Royapettah</option></select><label className="field-label">SELECT SHOWTIME</label><div className="time-grid">{times.map(t=><button className={showtime===t?'time-selected':''} onClick={()=>setShowtime(t)} key={t}>{t}</button>)}</div><div className="selected-row"><span>Selected seats</span><b>{selected.length?selected.join(', '):'None yet'}</b></div><div className="price-row"><span>Tickets ({selected.length})</span><b>₹{price}</b></div><div className="price-row"><span>Convenience fee</span><b>₹{selected.length?35:0}</b></div><div className="total-row"><span>Total amount</span><b>₹{selected.length?price+35:0}</b></div><button className="primary-btn full-btn" disabled={!selected.length} onClick={()=>setPage('checkout')}>Continue to checkout <span>→</span></button><p className="secure-note">Demo booking · No real payment will be charged</p></div></aside></div>
    </main>}

    {page==='checkout' && <main className="page-container checkout-page"><button className="back-link" onClick={()=>setPage('seats')}><ArrowLeft size={16}/> Back to seats</button><div className="page-title"><div className="eyebrow">ALMOST AT THE MOVIES</div><h1>Review your <span>booking.</span></h1><p>Check your details before confirming your demo booking.</p></div><div className="checkout-card"><div className="checkout-movie"><img src={movie.poster}/><div><div className="eyebrow">YOUR MOVIE</div><h2>{movie.title}</h2><p>{theatre}</p><p><CalendarDays size={14}/> Today · {showtime}</p><p><Armchair size={14}/> Seats: {selected.join(', ')}</p></div></div><div className="checkout-total"><span>Ticket subtotal</span><b>₹{price}</b><span>Convenience fee</span><b>₹35</b><div className="grand-total"><span>Amount payable</span><b>₹{price+35}</b></div></div><div className="demo-notice"><Sparkles size={18}/> This is a frontend demo. Confirming creates a sample ticket; no payment is processed.</div><button className="primary-btn full-btn" onClick={confirmBooking}>Confirm demo booking <Check size={17}/></button></div></main>}

    {page==='ticket' && <main className="page-container ticket-page"><div className="ticket-success"><div className="success-mark"><Check/></div><div className="eyebrow">YOUR MOVIE NIGHT IS SET</div><h1>{booking?'Booking confirmed.':'Your tickets'}</h1><p>{booking?'Your demo ticket has been created successfully.':'Your latest booking will appear here after you complete a demo booking.'}</p></div>{booking?<div className="ticket-card"><div className="ticket-top"><div><div className="eyebrow">CINEVERSE 3D · ADMIT ONE</div><h2>{booking.movie}</h2><p>{booking.theatre}</p></div><div className="ticket-code"><Ticket size={25}/><b>{booking.id}</b></div></div><div className="ticket-details"><div><small>DATE</small><b>{booking.date}</b></div><div><small>SHOWTIME</small><b>{booking.showtime}</b></div><div><small>SEATS</small><b>{booking.seats}</b></div><div><small>TOTAL PAID</small><b>₹{booking.total}</b></div></div><div className="fake-qr"><div className="qr-grid">{Array.from({length:81},(_,i)=><i key={i} style={{opacity:((i*7+i*i)%5)<2?1:.12}}/>)}</div><span>DEMO TICKET · NOT VALID FOR ENTRY</span></div></div>:<button className="primary-btn" onClick={()=>setPage('movies')}>Explore movies</button>}<button className="text-link ticket-home" onClick={()=>setPage('home')}>Return to home ↗</button></main>}

    <footer className="footer"><div className="brand footer-brand"><span className="brand-mark"><Film size={20}/></span><span>CINEVERSE<span className="brand-3d">3D</span><small>YOUR MOVIE UNIVERSE</small></span></div><p>Made for the love of cinema. <span>© 2025 CINEVERSE 3D</span></p><div className="footer-note">FRONTEND DEMO EXPERIENCE</div></footer>
  </div>
}

function MovieCard({movie,index,onClick}:{movie:Movie,index:number,onClick:()=>void}) {
  return <motion.button className="movie-card" onClick={onClick} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:index*.07,duration:.45}} whileHover={{y:-7}}>
    <div className="poster-wrap"><img src={movie.poster} alt={movie.title} loading="lazy"/><div className="poster-overlay"><span className="poster-tag">{movie.tag}</span><span className="poster-book">Book tickets <span>↗</span></span></div><span className="rating"><Star size={12} fill="currentColor"/>{movie.rating}</span></div><div className="movie-info"><b>{movie.title}</b><span>{movie.genre} <i>·</i> {movie.duration}</span></div>
  </motion.button>
}