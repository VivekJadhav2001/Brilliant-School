import { useState } from 'react'
import './App.css'
import EnquiryForm from './components/Forms/EnquiryForm'
import AdmissionForm from './components/Forms/AdmissionForm'
import TeacherForm from './components/Forms/TeacherForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="h-screen w-screen bg-slate-900 flex justify-center items-center">
      <EnquiryForm/>
      <AdmissionForm/>
      <TeacherForm/>
    </div>
  )
}

export default App
