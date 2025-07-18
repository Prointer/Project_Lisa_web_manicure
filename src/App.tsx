import { useState } from 'react'
import './App.css'
import Header from './sections/Header'


function App() {
  const [showModal, setShowModal] = useState<boolean>(false);
  const toggleModal = (): void => setShowModal(!showModal);

  return (
    <>
      <Header />
    </>
  )
}

export default App
