import { createRoot } from 'react-dom/client'
import App, { App2 as A, App3 } from './App'


createRoot(document.getElementById('root')).render(<div>
<App />
<A />
<App3 />
</div>)
