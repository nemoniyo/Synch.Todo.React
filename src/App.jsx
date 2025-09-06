import React, { useState } from 'react'
import { CircleCheck, Edit, Trash, Info } from 'lucide-react';
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const App = () => {
  const [data, setData] = useState([
    {
      id: 1,
      name: "Nemon",
      status: true,
      description: "Lololololo "
    },
    {
      id: 2,
      name: "Ali",
      status: false,
      description: "Lololololo "
    },
    {
      id: 3,
      name: "Said",
      status: true,
      description: "Lololololo "
    },
    {
      id: 4,
      name: "Kim kardash",
      status: false,
      description: "Lololololo "
    },
    {
      id: 5,
      name: "Emma Ly",
      status: true,
      description: "Lololololo "
    },
  ]);

  const [editUser, setEditUser] = useState(null);
  const [infoUser, setInfoUser] = useState(null);
  const [addUser, setAddUser] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  function deleteUser(id) {
    let newData = data.filter((element) => element.id !== id);
    setData(newData);
  };

  function changeStatus(id) {
    setData(
      data.map((e) =>
        e.id === id ? { ...e, status: !e.status } : e
      )
    );
  };

  function openEdit(user) {
    setEditUser(user);
  };

  function saveEdit(e) {
    e.preventDefault();

    if (!e.target.editName.value.trim() || !e.target.editDescription.value.trim()) {
      toast.error("Заполни все поля!");
      return;
    }

    setData(
      data.map((u) =>
        u.id === editUser.id
          ? {
              ...u,
              name: e.target.editName.value,
              description: e.target.editDescription.value,
              status: e.target.editStatus.value === "true",
            }
          : u
      )
    );
    setEditUser(null);
  };

  function saveAdd(e) {
    e.preventDefault();

    if (!e.target.addName.value.trim() || !e.target.addDescription.value.trim()) {
      toast.error("Заполни все поля!");
      return;
    }

    const newUser = {
      id: Date.now(),
      name: e.target.addName.value,
      description: e.target.addDescription.value,
      status: e.target.addStatus.value === "true",
    };
    setData([...data, newUser]);
    setAddUser(false);
  };

  const filteredData = data.filter((u) =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (<>
    <div className='p-[25px] flex gap-[100px] items-center'>
      <button onClick={() => setAddUser(true)} className='w-[150px] h-[55px] bg-[dodgerblue] text-[whitesmoke] text-[22px] rounded hover:opacity-75 transition-all duration-500'>Add +</button>
      <input type="text" placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-[250px] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-500 "/>
    </div>
    <div className='flex flex-wrap gap-[70px] p-[20px]'>
      {filteredData.map((element) => {
        return (
          <div key={element.id} className='w-[400px] h-[200px] border-[2px] border-[whitesmoke] rounded flex gap-[50px] p-[25px] shadow-lg'>
            <div className='flex flex-col gap-[20px] w-[50%]'>
              <h1 className='text-[24px] font-[500]'>{element.name}</h1>
              <p className='text-[20px] font-[500]'>{element.status ? "ACTIVE" : "INACTIVE"}</p>
              <p className='text-[18px] font-[400]'>{element.description}</p>
            </div>
            <div className='flex gap-[20px]'>
              <button className='text-[crimson]' onClick={() => deleteUser(element.id)}>
                <Trash />
              </button>
              <button className='text-[cornflowerblue]' onClick={() => openEdit(element)}>
                <Edit />
              </button>
              <button className='text-[cadetblue]' onClick={() => changeStatus(element.id)}>
                <CircleCheck />
              </button>
              <button className='text-[darkorange]' onClick={() => setInfoUser(element)}>
                <Info />
              </button>
            </div>
          </div>
        )
      })}
    </div>

    {editUser && (
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
        <form onSubmit={saveEdit} className='bg-white p-[20px] rounded shadow-lg flex flex-col gap-[15px] w-[350px]'>
          <h2 className='text-[22px] font-[600]'>Edit User</h2>
          <input name="editName" defaultValue={editUser.name} className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-500' />
          <input name="editDescription" defaultValue={editUser.description} className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-500' />
          <select name="editStatus" defaultValue={editUser.status ? "true" : "false"} className='border p-[8px]'>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
          <div className='flex gap-[5px]'>
            <button type="button" onClick={() => setEditUser(null)} className='w-1/2 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded transition-all duration-500'>Close</button>
            <button type="submit" className='w-1/2 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded transition-all duration-500'>Save</button>
          </div>
        </form>
      </div>
    )}

    {infoUser && (
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
        <div className='bg-white p-[20px] rounded shadow-lg flex flex-col gap-[15px] w-[350px]'>
          <h2 className='text-[22px] font-[600]'>User Info</h2>
          <p><b>Name: </b>{infoUser.name}</p>
          <p><b>Status: </b> {infoUser.status ? "ACTIVE" : "INACTIVE"}</p>
          <p><b>Description: </b> {infoUser.description}</p>
          <button onClick={() => setInfoUser(null)} className='bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded transition-all duration-500 w-full'>Close</button>
        </div>
      </div>
    )}

    {addUser && (
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
        <form onSubmit={saveAdd} className='bg-white p-[20px] rounded shadow-lg flex flex-col gap-[15px] w-[350px]'>
          <h2 className='text-[22px] font-[600]'>Add User</h2>
          <input name="addName" placeholder="Name" className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-500' />
          <input name="addDescription" placeholder="Description" className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-500' />
          <select name="addStatus" className='border p-[8px]'>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
          <div className='flex gap-[5px]'>
            <button type="button" onClick={() => setAddUser(false)} className='w-1/2 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded transition-all duration-500'>Close</button>
            <button type="submit" className='w-1/2 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded transition-all duration-500'>Save</button>
          </div>
        </form>
      </div>
    )}

    <ToastContainer position="top-right" autoClose={2000} />
  </>)
}

export default App 
