import { Scene } from './Scene'
import './App.css'

const ROVER_URL = 'https://www.rover.com/members/yee-teing-l-your-may-fall-in-love-with-me/'

function App() {
  return (
    <div className="app">
      {/* Hero */}
      <section className="hero">
        <Scene />
        <div className="hero-overlay">
          <h1>Your dog may fall in love with me</h1>
          <p className="subline">
            Star Sitter in Toronto / King West. One dog at a time — treated like temporary family.
          </p>
          <a href={ROVER_URL} target="_blank" rel="noopener noreferrer" className="cta">
            Book on Rover
          </a>
        </div>
      </section>

      {/* About */}
      <section className="section about">
        <h2>About Yee Teing</h2>
        <p>
          Software developer by day, dog person always. With over 10 years of experience caring for dogs, 
          I’m home full-time and bring the same patience and curiosity I use in code to every stay.
        </p>
        <p>
          Affectionate, patient, and playful — I spoil a little (within your rules) and send lots of photo updates 
          so you can see exactly how your pup is doing.
        </p>
      </section>

      {/* Services */}
      <section className="section services">
        <h2>Services</h2>
        <div className="cards">
          <div className="card">
            <h3>Boarding</h3>
            <p>1 dog at a time in my home. Your pup gets the full run of a calm, loving space.</p>
          </div>
          <div className="card">
            <h3>Dog Walking</h3>
            <p>Neighborhood walks around King West, Niagara, and The Well.</p>
          </div>
          <div className="card">
            <h3>Drop-ins</h3>
            <p>Quick visits for feeding, potty, and play while you’re out.</p>
          </div>
          <div className="card">
            <h3>Daycare</h3>
            <p>Daytime care with plenty of attention and rest.</p>
          </div>
        </div>
        <p className="philosophy">The “one at a time” philosophy — focused care, no overcrowding.</p>
      </section>

      {/* What a stay looks like */}
      <section className="section stay">
        <h2>What a Stay Looks Like</h2>
        <ul>
          <li>Meals and water on your schedule</li>
          <li>Walks and potty breaks every couple of hours</li>
          <li>Play, rest, and plenty of cuddles</li>
          <li>Dogs welcome on furniture and bed</li>
          <li>Regular photo and video updates</li>
        </ul>
      </section>

      {/* Highlights */}
      <section className="section highlights">
        <h2>Highlights</h2>
        <div className="badges">
          <span>⭐ Star Sitter</span>
          <span>🔒 Enhanced Background Check</span>
          <span>⚡ 100% Response Rate</span>
          <span>🐾 Senior Dog Experience</span>
          <span>💊 Can Administer Medication</span>
        </div>
      </section>

      {/* Reviews teaser */}
      <section className="section reviews">
        <h2>What Pet Parents Say</h2>
        <blockquote>
          “Yee was super accommodating… My dog immediately loved her and clearly had a great time.”
        </blockquote>
        <blockquote>
          “She is extremely professional and knows very well how to handle difficult dogs.”
        </blockquote>
        <blockquote>
          “She sent lots of updates and pictures and is a very friendly and nice person.”
        </blockquote>
        <a href={ROVER_URL} target="_blank" rel="noopener noreferrer" className="cta large">
          Book on Rover
        </a>
      </section>

      <footer>
        <p>Yee Teing L. · Toronto / King West · <a href={ROVER_URL} target="_blank" rel="noopener">Rover Profile</a></p>
      </footer>
    </div>
  )
}

export default App
