import React, { useEffect, useState } from 'react'
import { Trash, Edit, Plus, Check } from "lucide-react"

const App = () => {
  const [items, setitems] = useState([]);
  const [input, setinput] = useState("");
  const [editinput, seteditinput] = useState("");
  const [editindex, seteditindex] = useState(null)
  const [filter, setfilter] = useState("All");
  const [selected, setselected] = useState(null);

  const addfnc = () => {
    if (input.trim() === "") return;
    const newItem = { text: input, completed: false, id: Date.now(), description: "" };
    setitems([...items, newItem]);
    setinput("");
  }

  useEffect(() => { console.log("Items:", items); }, [items])

  const deletefnc = (targetId) => {
    setitems(items.filter((item) => item.id !== targetId))
    if (selected?.id === targetId) setselected(null);
  }

  const startedit = (targetId) => {
    const selectedItem = items.find(item => item.id === targetId)
    seteditindex(targetId)
    seteditinput(selectedItem.text)
  }

  const saveedit = (targetId) => {
    const updated = items.map((item) => item.id === targetId ? { ...item, text: editinput } : item)
    setitems(updated)
    if (selected?.id === targetId) setselected({ ...selected, text: editinput })
    seteditindex(null);
  }

  const toggleComplete = (targetId) => {
    const updated = items.map(t => t.id === targetId ? { ...t, completed: !t.completed } : t)
    setitems(updated)
    if (selected?.id === targetId) setselected(updated.find(i => i.id === targetId))
  }

  const filtered = items.filter(item => {
    if (filter === "active") return !item.completed
    if (filter === "completed") return item.completed
    return true;
  })

  return (
    <div className="flex h-screen bg-[#f5f5f0]">

      {/* LEFT PANEL */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">

        {/* HEADER */}
        <div className="px-6 pt-8 pb-4">
          <h1 className="text-2xl font-black text-gray-900">
            Today
            <span className="ml-3 text-xs px-2 py-0.5 bg-gray-100 rounded-full text-gray-500">
              {items.length}
            </span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            {new Date().toDateString()}
          </p>
        </div>

        {/* FILTERS */}
        <div className="px-6 flex gap-2 mb-4">
          {["All","active","completed"].map(f => (
            <button
              key={f}
              onClick={() => setfilter(f)}
              className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition
              ${filter === f ? "bg-black text-white" : "bg-gray-100 text-gray-500"}`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* ADD TASK */}
        <div className="px-6 flex gap-2 mb-4">
          <input
            type="text"
            value={input}
            onChange={(e)=>setinput(e.target.value)}
            onKeyDown={(e)=> e.key==="Enter" && addfnc()}
            placeholder="Add new task..."
            className="flex-1 px-3 py-2 text-sm rounded-xl border border-gray-200 outline-none"
          />
          <button
            onClick={addfnc}
            className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center"
          >
            <Plus size={16}/>
          </button>
        </div>

        {/* TASK LIST */}
        <ul className="flex-1 overflow-y-auto px-4 space-y-1">
          {filtered.map((item,index)=>(
            <li
              key={item.id}
              onClick={()=>setselected(item)}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer transition group
              ${selected?.id === item.id ? "bg-[#f5f5f0] border-l-4 border-black" : ""}`}
            >

              {/* CHECKBOX */}
              <button
                onClick={(e)=>{e.stopPropagation(); toggleComplete(item.id)}}
                className={`w-5 h-5 rounded-full border flex items-center justify-center
                ${item.completed ? "bg-black border-black" : "border-gray-400"}`}
              >
                {item.completed && <Check size={10} color="white"/>}
              </button>

              {/* TEXT / EDIT */}
              {editindex === item.id ? (
                <input
                  value={editinput}
                  onChange={(e)=>seteditinput(e.target.value)}
                  onClick={(e)=>e.stopPropagation()}
                  onKeyDown={(e)=> e.key==="Enter" && saveedit(item.id)}
                  className="flex-1 text-sm border-b outline-none"
                />
              ) : (
                <span
                  className={`flex-1 text-sm
                  ${item.completed ? "line-through text-gray-400" : "text-gray-800"}`}
                >
                  {index+1}. {item.text}
                </span>
              )}

              {/* ACTIONS */}
              <div className="flex gap-1 opacity-0 group-hover:opacity-100">
                {editindex === item.id ? (
                  <button
                    onClick={(e)=>{e.stopPropagation(); saveedit(item.id)}}
                    className="text-xs px-2 py-1 bg-green-500 text-white rounded"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={(e)=>{e.stopPropagation(); startedit(item.id)}}
                    className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center"
                  >
                    <Edit size={12}/>
                  </button>
                )}
                <button
                  onClick={(e)=>{e.stopPropagation(); deletefnc(item.id)}}
                  className="w-6 h-6 bg-red-100 text-red-500 rounded flex items-center justify-center"
                >
                  <Trash size={12}/>
                </button>
              </div>

            </li>
          ))}
        </ul>

        {/* FOOTER */}
        <div className="px-6 py-4 text-xs text-gray-400">
          {items.filter(i=>!i.completed).length} remaining
        </div>

      </div>

      {/* RIGHT PANEL */}
      <div className="flex-1 flex">

        {selected ? (
          <div className="p-10 max-w-xl">

            <h2 className={`text-3xl font-black mb-3
            ${selected.completed ? "line-through text-gray-400" : "text-black"}`}>
              {selected.text}
            </h2>

            <span className={`text-xs px-3 py-1 rounded-full font-semibold
            ${selected.completed
              ? "bg-green-100 text-green-600"
              : "bg-gray-100 text-gray-500"}`}>
              {selected.completed ? "Completed" : "In Progress"}
            </span>

            <div className="mt-8 flex gap-3">
              <button
                onClick={()=>toggleComplete(selected.id)}
                className="px-5 py-2 bg-black text-white rounded-xl text-sm font-bold"
              >
                {selected.completed ? "Mark Incomplete" : "Mark Complete"}
              </button>

              <button
                onClick={()=>deletefnc(selected.id)}
                className="px-5 py-2 bg-red-100 text-red-500 rounded-xl text-sm font-bold"
              >
                Delete
              </button>
            </div>

          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-300">
            <div className="text-5xl mb-4">✦</div>
            <p>Select a task</p>
          </div>
        )}

      </div>
    </div>
  )
}

export default App