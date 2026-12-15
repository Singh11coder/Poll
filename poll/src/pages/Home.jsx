import React,{useContext,useState} from 'react'
import { MyStore } from '../context/AuthContext';

const Home = () => {
  const {loggedInUser} = useContext(MyStore);
  const [candidates,setCandidates] = useState([
    { 
      id:1,
      name:"Kumar K",
      voteCount:0,
      total:"0%"
    },
    {
      id:2,
      name:"Striver",
      voteCount:0,
      total:"0%"
    },
    {
      id:3,
      name:"RoadSide Coder",
      voteCount:0,
      total:"0%"
    }
  ])
  const [votes,setVotes] = useState([]);
  
  const handleChecked = (id) => {
     console.log("clicked")
     let updateVotes = [...votes];

     let newVote = {
        id:Date.now(),
        userId:loggedInUser.id,
        candidateId:id
     }
     
     updateVotes.push(newVote);
     console.log(loggedInUser); 
  }

  return <div className="bg-gray-950 min-h-screen pl-100 pt-40">
       <div className="h-[300px] w-[500px] bg-white border-2 rounded-3xl">
           <h1 className="pl-14 text-3xl ">Best Youtube Channel For DSA</h1>
          
           {candidates.map((candidate,index) => {
            return <div key={index} className="px-10 py-4">
            <div className="flex justify-between">
              <div>
               <input 
                type="radio"
                checked={}
                onChange={() => handleChecked(candidate.id)}
               />
               <label> {candidate.name}</label>
              </div>
              <div>
               <h1>{candidate.voteCount} votes ({candidate.total}%)</h1> 
              </div>
             </div>
              <input 
                className="w-full" 
                type="range"
                min="0"
                max="100"
                readOnly
              />
           </div>})}

           {/* <div className="px-10 py-4">
            <div className="flex justify-between">
              <div>
               <input type="radio"/>
               <label> Striver</label>
              </div>
              <div>
               <h1>11 votes (total%)</h1> 
              </div>
             </div>
              <input className="w-full" type="range"/>
           </div>

           <div className="px-10 py-4">
            <div className="flex justify-between">
              <div>
               <input type="radio"/>
               <label> RoadSide Coder</label>
              </div>
              <div>
               <h1>11 votes (total%)</h1> 
              </div>
             </div>
              <input className="w-full" type="range"/>
           </div> */}


       </div>
    </div>
}

export default Home
