import React, { useContext, useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { APPContext } from '../Context/AppContext'
import { assets } from '../assets/assets'

const Appointment = () => {

  const { docId } = useParams()
  const { doctors } = useContext(APPContext)

  const [docInfo, setDocInfo] = useState(null)

  const fetchDocInfo =  async () => {
    const docInfo = doctors.find(doc => doc._id === docId)
    setDocInfo(docInfo)
    console.log(docInfo)
  }
  useEffect(() => {
    fetchDocInfo()
  }, [doctors, docId])

  return docInfo && (
    <div className='flex-1 border border-blue-600 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0'>
      {/* -----------------------doctors info ---------------------- */}
      <div>
        <p className='flex items-center gap-2 text-2xl font-medium text-gray-900'>
          {docInfo.name}
          <img className='w-5' src={assets.verified_icon} alt='' />
        </p>
        <div>
          <p> 
            {docInfo.degree} - {docInfo.speciality}
          </p>
          <button>
             {docInfo.experience} 
          </button>
        </div>
        {/* -------------------------- About Doctor------------------------- */}
        <div>
          <p>
            About <img src={assets.info_icon} alt='' />
          </p>
          <p>
            {docInfo.about}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Appointment