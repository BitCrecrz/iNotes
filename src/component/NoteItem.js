import React, { useContext } from "react";
import NoteContext from "../context/notes/NoteContext";

const NoteItem = (props) => {
  const context = useContext(NoteContext);
  const { note, updateNote } = props;
  const { deleteNote } = context;
  return (
    <div className="col-md-3 my-2">
      <div className="card">
        <div className="card-body">
          <h3 className="card-title">{note.title}</h3>
          <p className="card-text">{note.description}</p>
          <i className="far fa-trash-alt mx-2" onClick={()=>{ deleteNote(note._id)}}></i>
          <i className="far fa-edit mx-2"onClick={()=>{ updateNote(note)}}></i>
        </div>
      </div>
    </div>
  );
};

export default NoteItem;
