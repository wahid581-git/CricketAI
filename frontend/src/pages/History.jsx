import { useEffect, useState } from "react";

import { getHistory } from "../services/historyService";
import HistoryCard from "../components/history/HistoryCard";

export default function History() {

  const [history,setHistory]=useState([]);

  const [loading,setLoading]=useState(true);

  useEffect(()=>{

    loadHistory();

  },[]);

  async function loadHistory(){

    try{

      const data=await getHistory();

      setHistory(data);

    }catch(err){

      console.log(err);

    }finally{

      setLoading(false);

    }

  }

  if(loading){

    return(

      <div className="min-h-screen bg-[#070B14] flex justify-center items-center text-white">

        Loading Analysis History...

      </div>

    );

  }

  return(

    <div className="min-h-screen bg-[#070B14]">

      <div className="max-w-7xl mx-auto p-8">

        <h1 className="text-5xl font-bold text-white">

          Analysis History

        </h1>

        <p className="text-slate-400 mt-3">

          Review every AI analysis you've completed.

        </p>

        <div className="space-y-8 mt-10">

          {history.length===0 ? (

            <div className="rounded-3xl border border-dashed border-white/20 p-20 text-center text-slate-400">

              No analyses yet.

            </div>

          ) : (

            history.map((analysis)=>(

              <HistoryCard

                key={analysis.id}

                analysis={analysis}

              />

            ))

          )}

        </div>

      </div>

    </div>

  );

}
