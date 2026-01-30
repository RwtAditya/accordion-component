import { useState } from 'react'
import './App.css'


const Accordion = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className='container'>
      {items.map((item, index) =>
        <div className="title" style={{ display: 'grid', gridTemplateColumns: '1fr auto', borderBottom: '2px solid grey' }}>
          <h3 >{item.title}</h3>
          <button onClick={() => setActiveIndex(activeIndex === index ? null : index)}>{activeIndex === index ? "-" : "+"}</button>
          <div className='content' style={{ display: activeIndex === index ? "block" : "none", gridColumn: '1/-1' }}>
            <p>{item.content}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {

  return (
    <>
      <h2 style={{ textAlign: 'center' }}>Accordion Components</h2>
      <Accordion items={[
        {
          title: "What is Github and how does it work?",
          content:
            "GitHub is the home for all developers—a platform where you can share code, contribute to open source projects, or even automate your workflow with tools like GitHub Actions and Packages. If you’re just getting started with GitHub, you may know us best as a place for version control and collaboration.",
        },
        {
          title: "How do I see GitHub's availability?",
          content: "Check our real-time status report",
        },
        {
          title: "Why is GitHub so popular?",
          content:
            "GitHub is built by developers for developers, and we’re proud to be home to the world’s largest open source community. With 50 million developers and millions more open source projects, GitHub has become the go-to place to collaborate and build software together.",
        },
      ]} />
    </>
  )
}

export default App
