import React, {useState, useContext} from 'react'
import NoteContext from "../context/notes/NoteContext";

const Addnote = () => {
    const context = useContext(NoteContext);
    const { addNote } = context;

    const [note, setNote] = useState({title: "", description:"",tag:""})

    const onClick =(e)=>{
        e.preventDefault();
        addNote(note.title, note.description, note.tag);
        setNote({title: "", description:"",tag:""})
    }

    const onChange =(e)=>{
        setNote({...note, [e.target.name]: e.target.value })
    }
    
    return (
        <div className="container">
        <h2>Add New Note on Cloud</h2>
        <form>
          <div className="form-group">
            <label htmlFor="Title">Title</label>
            <input
              type="text"
              className="form-control"
              id="title"
              name="title"
              value={note.title}
              aria-describedby="emailHelp"
              placeholder="Enter Title (Atleast 3 characters)"
              onChange={onChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="Description">Description</label>
            <input
              type="text"
              className="form-control"
              id="description"
              name="description"
              value={note.description}
              placeholder="Enter Description (Atleast 5 characters)"
              onChange={onChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="Tag">Tag</label>
            <input
              type="text"
              className="form-control"
              id="tag"
              name="tag"
              value={note.tag}
              placeholder="Enter Tag"
              onChange={onChange}
            />
          </div>
          <button disabled={note.title.length < 3 || note.description.length < 5  } type="submit" className="btn btn-outline-success my-2"onClick={onClick} >
            Save Note
          </button>
        </form>
      </div>
    )
}

export default Addnote
