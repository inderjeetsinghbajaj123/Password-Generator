import { useState } from 'react'
import './App.css'
import { LC, NC, SC, UC } from './data/PassChar'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'   

function App() {
  const [uppercase, setuppercase] = useState(false)
  const [lowercase, setlowercase] = useState(false)
  const [number, setnumber] = useState(false)
  const [symbols, setsymbols] = useState(false)
  const [passwordlength, setpasswordlength] = useState(10)
  const [fpass, setfpass] = useState("")

  let createPassword = () => {
    let finalpass = ""
    let charset = "";
    if (uppercase || lowercase || number || symbols) {
      if (uppercase) charset += UC;
      if (lowercase) charset += LC;
      if (number) charset += NC;
      if (symbols) charset += SC;

      for (let index = 0; index < passwordlength; index++) {
        finalpass += charset.charAt(Math.floor(Math.random() * charset.length))
      }
      setfpass(finalpass)

      toast.success("Password Generated!");
    } else {
      toast.error("Select at least one option!");
    }
  }

  let copypass = () => {
    navigator.clipboard.writeText(fpass)
    toast.info("Copied to clipboard!");      
  }

  return (
    <>
      <ToastContainer/>
   <div className='text-3xl text-center h'><span className='text-green-400 font-bold'>&lt;/</span>PASS-GEN-OP<span className='text-green-400 font-bold '>/&gt;</span></div>
      <div className="info text-center font-bold shadow text-green-600">
        CREATE PASSWORD IN SECONDS WITH REACT
      </div>

      <div className="container h-[400px] w-[400px] bg-amber-200 p-5 text-center ">
        <h1 className=' h1 text-3xl font-bold '>Password Generator</h1>

        <div className="box flex justify-center">
          <input className=' input bg-white text-2xl ' type="text" readOnly value={fpass} />
          <button className='bg-orange-400 ' onClick={copypass}>Copy</button>
        </div>

        <div className="length flex justify-around">
          <label>Password Length</label>
          <input type="number" className='bg-white text-center' max={20} min={5}
            value={passwordlength} onChange={(e) => setpasswordlength(e.target.value)} />
        </div>

        <div className="length flex justify-around">
          <label> Include UpperCase Letters</label>
          <input type="checkbox" checked={uppercase} onChange={() => setuppercase(!uppercase)} />
        </div>

        <div className="length flex justify-around">
          <label> Include LowerCase Letters</label>
          <input type="checkbox" checked={lowercase} onChange={() => setlowercase(!lowercase)} />
        </div>

        <div className="length flex justify-around">
          <label> Include Numbers</label>
          <input type="checkbox" checked={number} onChange={() => setnumber(!number)} />
        </div>

        <div className="length flex justify-around">
          <label> Include Symbols</label>
          <input type="checkbox" checked={symbols} onChange={() => setsymbols(!symbols)} />
        </div>

        <button className='bg-white w-[90%] font-bold btn' onClick={createPassword}>
          Generate Password
        </button>
      </div>

      <div className="manager text-2xl text-center">
        CREATED WITH ❤️ BY INDERJEET
      </div>
    </>
  )
}

export default App
