import React, { useContext, useEffect, useRef, useState } from "react";
import { useHistory } from "react-router-dom";
import NoteContext from "../context/notes/NoteContext";
import Addnote from "./Addnote";
import NoteItem from "./NoteItem";

const Notes = () => {
  const context = useContext(NoteContext);
  let history = useHistory();
  const { notes, getNotes, editNote } = context;
  const [note, setNote] = useState({id:"", etitle: "", edescription:"",etag:""})
  useEffect(() => {
    if(localStorage.getItem('token')){
      getNotes();
    }
    else{
      history.push('/login')
    }
    // eslint-disable-next-line 
    }, []);
    
    const ref = useRef(null);
    const refClose = useRef(null);

  const onClick =(e)=>{
    refClose.current.click();
      editNote(note.id, note.etitle, note.edescription, note.etag);
  }

  const onChange =(e)=>{
      setNote({...note, [e.target.name]: e.target.value })
  }
  

  const updateNote = (currentNote) => {
    ref.current.click();
    setNote({id:currentNote._id, etitle: currentNote.title, edescription: currentNote.description, etag: currentNote.tag});
  };


  return (
    <>
      <Addnote />
      <button
        type="button"
        ref={ref}
        className="btn btn-outline-success d-none"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
      >
        Launch demo modal
      </button>

      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                Edit Note
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="form-group">
                  <label htmlFor="Title">Title</label>
                  <input
                    type="text"
                    className="form-control"
                    value={note.etitle}
                    id="etitle"
                    name="etitle"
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
                    value={note.edescription}
                    id="edescription"
                    name="edescription"
                    placeholder="Description (Atleast 5 characters)"
                    onChange={onChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="Tag">Tag</label>
                  <input
                    type="text"
                    className="form-control"
                    value={note.etag}
                    id="etag"
                    name="etag"
                    placeholder="Tag"
                    onChange={onChange}
                  />
                </div>
               </form>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                ref={refClose}
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button disabled= {note.etitle.length < 3 || note.edescription.length < 5  } type="button" className="btn btn-outline-success" onClick={onClick}>
                Update changes
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="row my-3">
        <h2>Your Saved Notes</h2>
        {notes.map((note) => {
          return (
            <NoteItem key={note._id} updateNote={updateNote} note={note} />
          );
        })}
      </div>
    </>
  );
};

export default Notes;
