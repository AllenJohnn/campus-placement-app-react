import './App.css'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ViewStudents from './components/ViewStudents'
import AddRegistration from './components/AddStudent'
import DeleteReg from './components/DeleteReg'
import SearchReg from './components/SearchReg'

function App() {

  return (
    <>
     <BrowserRouter>
    <Routes>
  <Route path="/" element={<Navigate to="/add" replace />} />
  <Route path="add" element={<AddRegistration />} />
  <Route path="search" element={<SearchReg />} />
  <Route path="delete" element={<DeleteReg />} />
  <Route path="view" element={<ViewStudents />} />
</Routes>
     </BrowserRouter>
    </>
  )
}

export default App
