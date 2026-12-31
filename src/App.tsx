import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { projects } from './content/projects'
import { Hero } from './sections/Hero'
import { Projects } from './sections/projects/Projects'
import { SampleDemo } from './sections/projects/SampleDemo'
import { Experience } from './sections/Experience'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Certificates } from './sections/Certificates'
import { Contact } from './sections/Contact'

// Keep the menu and page in the same order. IDs are also public URL fragments.
const sections = [
  { id: 'home', label: 'Home', Component: Hero },
  { id: 'projects', label: 'Projects', Component: Projects },
  { id: 'experience', label: 'Experience', Component: Experience },
  { id: 'about', label: 'About', Component: About },
  { id: 'skills', label: 'Skills', Component: Skills },
  { id: 'certificates', label: 'Certificates', Component: Certificates },
  { id: 'contact', label: 'Contact', Component: Contact },
]

export function App() {
  const demoId = new URLSearchParams(location.search).get('demo')
  const demo = projects.find((project) => project.id === demoId)
  if (demo) return <SampleDemo project={demo} />
  return (
    <>
      <Header navigation={sections} />
      <main>
        {sections.map(({ id, Component }) => (
          <Component key={id} id={id} />
        ))}
      </main>
      <Footer />
    </>
  )
}
