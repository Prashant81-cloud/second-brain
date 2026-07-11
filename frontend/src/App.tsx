import AppRoutes from "./Routes/AppRoutes"
import { ErrorToastProvider } from "./context/ErrorToastContext"


function App() {
  return (
    <ErrorToastProvider>
      <AppRoutes/>
    </ErrorToastProvider>
  )
}

export default App
