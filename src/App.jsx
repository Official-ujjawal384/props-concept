import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from "./component/card.jsx";


function App() {
  const jobs = [
    {
      brandLogo: "https://imgs.search.brave.com/9-8_m_zQJ04qKHbj9PsgyKxg84FW8KD42OMAGwUcgVU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/cy13b3JsZC5uZXQv/d3AtY29udGVudC91/cGxvYWRzLzIwMjAv/MDQvQW1hem9uLVN5/bWJvbC03MDB4Mzk0/LmpwZw",
      companyName: "Amazon",
      jobRole: "Senior UI/UX Designer",
      type: "Part-time",
      level: "Senior-level",
      payment: "$120/hr",
      location: "Mumbai, India",
      post: "5 days ago",
    },
    {
      brandLogo: "https://imgs.search.brave.com/HTvFs9YjRzbqhaVEikC8fhOE0Bvl0xilwjuzry97934/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLmRh/aWx5bWFpbC5jby51/ay8xcy8yMDI1LzA1/LzEzLzEzLzk4MzI5/MDI1LTE0NzA2NzUz/LWltYWdlLW0tMjZf/MTc0NzEzODU3NDAx/Ny5qcGc",
      companyName: "Google",
      jobRole: "Frontend Developer",
      type: "Full-time",
      level: "Mid-level",
      payment: "$150/hr",
      location: "Bangalore, India",
      post: "10 days ago",
    },
    {
      brandLogo: "https://imgs.search.brave.com/9FLf4E7kp19GksFwqMfaMyLlcsRR-tP3Yl-p27kTyj4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/YnJhbmRmZXRjaC5p/by9pZGNobWJvSEVa/L3cvNDAwL2gvNDAw/L3RoZW1lL2Rhcmsv/aWNvbi5qcGVnP2M9/MWJ4aWQ2NE11cDdh/Y3pld1NBWU1YJnQ9/MTcyNzcwNjY1ODk3/MQ",
      companyName: "Microsoft",
      jobRole: "Backend Engineer",
      type: "Remote",
      level: "Senior-level",
      payment: "$140/hr",
      location: "Hyderabad, India",
      post: "2 days ago",
    },
    {
      brandLogo: "https://imgs.search.brave.com/pGqfwnAyEbFQCWLWbz2ufVBdYOUsivPgRkQdjwscHII/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE3/ODE3ODQyNC9waG90/by9uZXRmbGl4LWxv/Z28taXMtc2NyZWVu/ZWQtb24tYS1tb2Jp/bGUtcGhvbmUtZm9y/LWlsbHVzdHJhdGlv/bi1waG90by1rcmFr/b3ctcG9sYW5kLW9u/LW9jdG9iZXIuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPTgt/WkgzbUxZN1loZnIz/b3E0TWV4LUVTVmdW/Z1FfNy1jSzRwbVUw/aVVGZGs9",
      companyName: "Netflix",
      jobRole: "Product Designer",
      type: "Contract",
      level: "Mid-level",
      payment: "$110/hr",
      location: "Delhi, India",
      post: "5 days ago",
    },
    {
      brandLogo: "https://imgs.search.brave.com/W2GSmeX06IzepHl2uEEBKvRBwl9xr0rMfesJZ_XWgUw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAyMy8w/MS8xNi8xMC8yOC9h/cHBsZS03NzIyMDc4/XzY0MC5qcGc",
      companyName: "Apple",
      jobRole: "iOS Developer",
      type: "Full-time",
      level: "Senior-level",
      payment: "$200/hr",
      location: "Pune, India",
      post: "7 days ago",
    },
    {
      brandLogo: "https://imgs.search.brave.com/iBh_OGsj0zgMWV1FAEdm3u8tHMgHkaG9IMhoz-GaMro/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc3RpY2twbmcu/Y29tL2ltYWdlcy82/MWZhZTJkMzk1ZTZj/YTAwMDQ3YjRmMTIu/cG5n",
      companyName: "Meta",
      jobRole: "UI Designer",
      type: "Part-time",
      level: "Junior-level",
      payment: "$90/hr",
      location: "Noida, India",
      post: "2 days ago"
    },
    {
      brandLogo: "https://imgs.search.brave.com/6iFsX8DiYTKZd3QtSCuxzPU4_ZTJ9YVZ_Q3yrIZnzHg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE3/ODg1ODY5MC9waG90/by9sb25kb24tdW5p/dGVkLWtpbmdkb20t/b2N0b2Jlci0xNi1h/LXZpZXctb2YtdGhl/LXNwb3RpZnktbG9n/by1vbi1hLXNjcmVl/bi1vbi1vY3RvYmVy/LTE2LTIwMjQtaW4u/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PW9Gck5jV2Y4U05Y/R0RmOTVqN3BFSjBS/SGJMTnYwTDFNM3FK/Q1hfOEJWRHc9",
      companyName: "Spotify",
      jobRole: "Frontend Developer",
      type: "Remote",
      level: "Mid-level",
      payment: "$130/hr",
      location: "Chennai, India",
      post: "15 days ago"
    },
    {
      brandLogo: "https://imgs.search.brave.com/W2GQ2UXDZdphUXNZsgclTnJC0bMN7J8VNajb3ANLGes/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzE2LzEzLzA4LzAw/LzM2MF9GXzE2MTMw/ODAwOTZfZUdhdU9Q/ZjdETThWQzM5OVA1/OU80RVFkSm9ycVBz/RXEuanBn",
      companyName: "Tesla",
      jobRole: "Full Stack Engineer",
      type: "Full-time",
      level: "Senior-level",
      payment: "$180/hr",
      location: "Gurugram, India",
      post: "1 days ago"
    },
    {
      brandLogo: "https://imgs.search.brave.com/OWKL787qrbE2kjyEzQPw0Re_UPaPekSpehJon9gwoZg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNTIy/ODMzMzc4L3Bob3Rv/L2JlbmdhbHVydS1p/bmRpYS1vdXRzaWRl/LXZpZXctb2YtZmxp/cGthcnQtb2ZmaWNl/LXNob3Qtb24tb2N0/b2Jlci0wMS0yMDE1/LWluLWJlbmdhbHVy/dS1pbmRpYS5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9UElZ/MFh5YlFFNl9nNkhB/bnF2eEtLLTNTTmVl/V2FmTHFhcVdPYVBG/WUkyVT0",
      companyName: "Flipkart",
      jobRole: "React Developer",
      type: "Contract",
      level: "Mid-level",
      payment: "$100/hr",
      location: "Kolkata, India",
      post: "15 days ago"
    },
    {
      brandLogo: "https://imgs.search.brave.com/LbQ9DOW4fdKsp80DtlJJ5RpCsX3_LUsssgr6ShPhvug/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9mYWJy/aWticmFuZHMuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy9BZG9i/ZS1Mb2dvLUhpc3Rv/cnktNi0xMjAweDc1/MC5wbmc",
      companyName: "Adobe",
      jobRole: "UX Researcher",
      type: "Full-time",
      level: "Senior-level",
      payment: "$160/hr",
      location: "Pune, India",
      post: "22 days ago"
    },
    {
      brandLogo: "https://imgs.search.brave.com/7QdgiyRHW4Co6SltCaWN2Us17G7_bkOksGIgF19lAb4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/ZmluYW5jaWFsZXhw/cmVzcy5jb20vd3At/Y29udGVudC91cGxv/YWRzLzIwMjAvMDgv/cGF5dG02NC5qcGc_/dz0xMDI0",
      companyName: "Paytm",
      jobRole: "Software Engineer",
      type: "Part-time",
      level: "Junior-level",
      payment: "$80/hr",
      location: "Noida, India",
      post: "12 days ago"
    },
    {
      brandLogo: "https://imgs.search.brave.com/Lc8MvrLtcTzPLdlK1QXsg06FCplkyD-aMK-fL1s4nfA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2h1dHRlcnN0b2Nr/LmNvbS9pbWFnZS1w/aG90by90YXRhLWNv/bnN1bHRhdGlvbi1z/ZXJ2aWNlLXRjcy1s/b2dvLTI2MG53LTI0/ODY0OTI2OTkuanBn",
      companyName: "TCS",
      jobRole: "Java Developer",
      type: "Full-time",
      level: "Mid-level",
      payment: "$75/hr",
      location: "Mumbai, India",
      post: "9 days ago"
    },
    {
      brandLogo: "https://imgs.search.brave.com/Y7l0rAn5p7v3GvIVaT6zdChMyz6NcmW1ThLXev0P64Y/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9tYXIt/bW91bnRhaW4tdmll/dy1jYS11c2Etd2lw/cm8tbG9nby10aGVp/ci1vZmZpY2VzLXNp/bGljb24tdmFsbGV5/LXdpcHJvLWx0ZC1p/bmRpYW4tbXVsdGlu/YXRpb25hbC1tYXIt/bW91bnRhaW4tdmll/dy1jYS0xNzc3NjI0/NDcuanBn",
      companyName: "Wipro",
      jobRole: "Angular Developer",
      type: "Contract",
      level: "Mid-level",
      payment: "$85/hr",
      location: "Pune, India",
      post: "6 days ago"
    },
    {
      brandLogo: "https://imgs.search.brave.com/N7Sb3lOiUqBpxjG_w1iaTg1XIc_WrZQJaIGZTrzYIuE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2EzLzkw/L2ZlL2EzOTBmZTYy/MDI1NTY5ODk5MzNi/N2ZiZmFlOTIzZDFl/LmpwZw",
      companyName: "Infosys",
      jobRole: "DevOps Engineer",
      type: "Full-time",
      level: "Senior-level",
      payment: "$150/hr",
      location: "Bangalore, India",
      post: "2 days ago"
    },
    {
      brandLogo: "https://imgs.search.brave.com/exvNAXV7hUQShi0GsNVNsPUbTP5Pfrd6mmdxz5thWkY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE2/NDA5NDIzNS9waG90/by9zaWduYWdlLWZv/ci16b21hdG8tbHRk/LW9uLWEtY29vbGVy/LWJhZy1hdC10aGUt/YmFjay1vZi1hLW1v/dG9yY3ljbGUtaW4t/YmVuZ2FsdXJ1LWlu/ZGlhLW9uLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1ydGI4/RTcwSV9RT2Vra3Ru/cWY5T3Azc1ZlUFlG/eE1iaXMtYi1OekpN/U240PQ",
      companyName: "Zomato",
      jobRole: "Data Analyst",
      type: "Part-time",
      level: "Junior-level",
      payment: "$70/hr",
      location: "Delhi, India",
      post: "1 days ago"
    },

  ];


  return (
    <>
      <div className='allCardhandle'>
        {jobs.map(function (elem) {
          return <Card logo={elem.brandLogo} company={elem.companyName} role={elem.jobRole} time={elem.type} postion={elem.level} pay={elem.payment} loctaion={elem.location} post={elem.post}/>
        })}

      </div>




    </>
  )
}

export default App
