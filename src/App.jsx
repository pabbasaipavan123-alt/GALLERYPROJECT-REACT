import { useEffect } from "react";
import React, { useState } from "react";
import axios from "axios";
import Card from "./components/Card";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  async function getData() {
    const rawData = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=14`,
    );
    setUserData(rawData.data);
  
  }

  useEffect(function () {
    getData();
  }, [index]);
  let printUserData = <h1 className="tex-xs font-semibold text-gray-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">  Loading....</h1>

  if (userData.length > 0) {
    printUserData = userData.map((ele, idx) => {
      return (
        <div key={idx}>
          <Card ele={ele}/>
        </div>
      );
    });
  }

  return (
    <div className="min-h-screen h-full w-full bg-black p-4 text-white">
      
      <div className="flex flex-wrap  h-120 gap-10 p-2">
        {printUserData}

      </div>

      <div className="flex  justify-center items-center gap-6 p-4">
        <button 
        style={{opacity:index == 1 ? 0.5 : 1}}
        onClick={()=>{
          if(index>1){
            setIndex(index-1)
            setUserData([])
          }
        }}
        className="bg-amber-400 text-sm cursor-pointer  active:scale-95 text-black py-2 px-4 font-bold  rounded-xl">
          prev
        </button>
        Page {index}
        <button
         onClick={()=>{
          
            console.log('ji')
            setIndex(index+1)
            setUserData([])
       
         }}
         className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black py-2 px-4 font-bold  rounded-xl">
          next
        </button>
      </div>
    </div>
  );
};

export default App;
