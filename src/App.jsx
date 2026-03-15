import React, { useState } from "react";

const App = () => {
  const [heading, setHeading] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]); // ✅ moved here

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({ heading, details });
    setTask(copyTask);

    setHeading("");
    setDetails("");
  };

  const deleteNote = (index) => {
    const copyTask = [...task];
    copyTask.splice(index, 1);
    setTask(copyTask);
  };

  return (
    <div className=" flex lg:flex-row flex-col gap-5 w-full">
      <form
        onSubmit={submitHandler}
        className="flex flex-col  lg:w-1/2 gap-10 px-6"
      >
        <div className="flex flex-col gap-4">
          <h2 className="font-bold text-4xl text-white">Add Notes</h2>

          <input
            className="border-2 w-full px-2 py-4 font-bold border-white rounded text-white"
            type="text"
            placeholder="Enter Notes Heading"
            value={heading}
            onChange={(e) => setHeading(e.target.value)}
          />

          <textarea
            className="border-2 px-2 font-medium py-6 border-white rounded text-white"
            placeholder="Write Details Here"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          ></textarea>

          <button
            type="submit"
            disabled={!heading || !details}
            className="bg-white text-black px-4 active:scale-95 font-bold text-xl py-2 rounded hover:bg-gray-200"
          >
            ADD Notes
          </button>
        </div>
      </form>

      <div className="px-8 flex flex-col gap-10 lg:border-l-4 h-screen border-white lg:w-1/2">
        <h2 className="font-bold text-4xl text-white">Your Notes</h2>

        <div className="flex flex-wrap gap-5 overflow-auto no-scrollbar">
          {task.map((item, index) => {
            return (
              <div
                key={index}
                className="bg-cover overflow-auto no-scrollbar bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] flex flex-col justify-between text-black p-4 rounded h-62 w-50"
              >
                <div>
                  <h3 className="leading-tight font-bold text-lg mb-2">
                    {item.heading}
                  </h3>
                  <p className="text-gray-800 text-sm font-medium">
                    {item.details}
                  </p>
                </div>
                <button
                  onClick={() => {
                    deleteNote(index);
                  }}
                  className="bg-red-500   text-white px-4 py-2 font-bold text-xs rounded active:scale-95"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
