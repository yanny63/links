import { useState } from 'react'
import './App.css'
import GradientBackground from './components/bg'
import { motion, AnimatePresence } from 'framer-motion'

function App() {
  const [ previewOpen, setPreviewOpen ] = useState(false)
  const [ mockup, setMockup ] = useState(0)

  function handleOverlayClick(e: React.MouseEvent) {
    if (e.currentTarget !== e.target) {
      setMockup(prev => prev === 1 ? 0 : 1);
      return;
    }
    setPreviewOpen(false);
  }

  return (
    <>
      <GradientBackground speed={0.3} />
      <main className='main'>
        <h1>My projects</h1>
        <section className='app'>
          <div className='inner'>
            <h2>Lexi</h2>
            <p>Dictionary and flashcards in one place. Look up a word, save it and practice with flashcards</p>
            <a className='button' download={"Lexi"} href="https://expo.dev/artifacts/eas/bLlbca1SmlMclD8_yzVpJ6JRKAU_XGZj_nYXAOUtja8.apk">Download for Android</a>
          </div>
          <div className='inner flashcard'>
            <small>Norwegian → Polish</small>
            <strong>å lære</strong>
            <span>uczyć się</span>
          </div>
        </section>
        <section className='app'>
          <div className='inner'>
            <div className='tag'>Coming soon</div>
            <h2>CS2 stats analyser</h2>
            <p>A CS2 demo analyzer featuring advanced performance metrics, interactive 2D replays, and automated gameplay insights</p>
            <a href='https://github.com/yanny63/cs_stats_evaluator' onClick={(e) => {e.preventDefault(); return;}} className='button disabled'>Check it out</a>
          </div>
          <div className='inner'>

          </div>
        </section>
        <section className='app'>
          <div className='inner'>
            <div className='tag'>Beta</div>
            <h2>LastPush</h2>
            <p>A workout tracking platform where you can create training plans, log workout sessions, track your progress, and connect with other athletes</p>
            <div className='buttons'>
              <a href='https://lastpush.pages.dev' className='button'>Check it out</a>
              <a onClick={(e) => {e.preventDefault(); setPreviewOpen(true)}} className='button-border'>Check out the preview</a>
            </div>
          </div>
        </section>
      </main>
      <footer className='footer'>
        <span color='var(--text-muted)'>yanny &copy; 2026</span>
        <div>
          <a className='footer-link' href='https://github.com/yanny63/'>
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="bi" viewBox="0 0 16 16">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
            </svg>
          </a>  
          <a className='footer-link' href='https://www.tiktok.com/@yanny63_'>
            <svg viewBox="0 0 32 32" className="bi" version="1.1" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="tiktok-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#25F4EE" />
                  <stop offset="100%" stopColor="#FE2C55" />
                </linearGradient>
              </defs>
              <path
                fill="url(#tiktok-gradient)"
                d="M16.656 1.029c1.637-0.025 3.262-0.012 4.886-0.025 0.054 2.031 0.878 3.859 2.189 5.213l-0.002-0.002c1.411 1.271 3.247 2.095 5.271 2.235l0.028 0.002v5.036c-1.912-0.048-3.71-0.489-5.331-1.247l0.082 0.034c-0.784-0.377-1.447-0.764-2.077-1.196l0.052 0.034c-0.012 3.649 0.012 7.298-0.025 10.934-0.103 1.853-0.719 3.543-1.707 4.954l0.020-0.031c-1.652 2.366-4.328 3.919-7.371 4.011l-0.014 0c-0.123 0.006-0.268 0.009-0.414 0.009-1.73 0-3.347-0.482-4.725-1.319l0.040 0.023c-2.508-1.509-4.238-4.091-4.558-7.094l-0.004-0.041c-0.025-0.625-0.037-1.25-0.012-1.862 0.49-4.779 4.494-8.476 9.361-8.476 0.547 0 1.083 0.047 1.604 0.136l-0.056-0.008c0.025 1.849-0.050 3.699-0.050 5.548-0.423-0.153-0.911-0.242-1.42-0.242-1.868 0-3.457 1.194-4.045 2.861l-0.009 0.030c-0.133 0.427-0.21 0.918-0.21 1.426 0 0.206 0.013 0.41 0.037 0.61l-0.002-0.024c0.332 2.046 2.086 3.59 4.201 3.59 0.061 0 0.121-0.001 0.181-0.004l-0.009 0c1.463-0.044 2.733-0.831 3.451-1.994l0.010-0.018c0.267-0.372 0.45-0.822 0.511-1.311l0.001-0.014c0.125-2.237 0.075-4.461 0.087-6.698 0.012-5.036-0.012-10.060 0.025-15.083z"
              />
            </svg>
          </a>
        </div>
      </footer>
      <AnimatePresence>
        { previewOpen &&
        <motion.div onClick={(e) => {handleOverlayClick(e)}} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className='overlay'>
          <img style={mockup === 0 ? { zIndex: 1 } : { zIndex: 0 } } className='phone-mockup' src='../assets/Screenshot_2026-12-14-13-51-04-052_com.android.chrome-edit-portrait.png' alt='' />
          <img style={mockup === 1 ? { zIndex: 1 } : { zIndex: 0 } } className='phone-mockup' src='../assets/Screenshot_2026-12-14-13-51-21-742_com.android.chrome-edit-portrait.png' alt='' />
        </motion.div> }
      </AnimatePresence>
    </>
  )
}

export default App
