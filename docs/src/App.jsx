import CECPortal from './CECPortal.jsx'
import AccessGate from './AccessGate.jsx'

export default function App() {
  return (
    <AccessGate>
      <CECPortal />
    </AccessGate>
  )
}
