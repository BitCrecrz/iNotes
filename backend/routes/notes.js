const express = require("express");
const Router = express.Router();
const fetchuser = require("../middleware/fetchuser");
const Note = require("../models/Note");
const { body, validationResult } = require("express-validator");

// route 1 fetch all notes by Get "./api/notes/fetchnotes". login required
Router.get("/fetchnotes", fetchuser, async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user.id });

    res.json(notes);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server Error:");
  }
});

// route 2 create a notes using post "./api/notes/addnotes". login required

// adding input validation

Router.post(
  "/addnotes",
  fetchuser,
  [
    body(
      "title",
      "Please Enter a valid title. min 3 character required"
    ).isLength({ min: 3 }),
    body(
      "description",
      "Please Enter a valid description. min 5 character required"
    ).isLength({ min: 5 }),
  ],
  async (req, res) => {
    try {
      const { title, description, tag } = req.body;

      //   if any error in input validation return error
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const note = new Note({
        title,
        description,
        tag,
        user: req.user.id,
      });
      const savedNote = await note.save();
      // sending response

      res.json(savedNote);

      // catching  errors if any unexpacted error occured
    } catch (error) {
      console.error(error.message);
      res.status(500).send("Internal Server Error:");
    }
  }
);

// route 3 update an existing notes using put "./api/notes/updatenotes/:id". login required

// adding input validation

Router.put("/updatenotes/:id", fetchuser, async (req, res) => {
  try {
    const { title, description, tag } = req.body;
    //  creating a newNote object and getting value as newNote.value
    const newNote = {};
    if (title) {
      newNote.title = title;
    }
    if (description) {
      newNote.description = description;
    }
    if (tag) {
      newNote.tag = tag;
    }

    // find the note for update & update it
    let note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).send("Not Found");
    }
    // check wheter user aurthorised or not
    if (note.user.toString() !== req.user.id) {
      return res.status(401).send("Access Denied");
    }
    // find notes using id
    note = await Note.findByIdAndUpdate(
      req.params.id,
      { $set: newNote },
      { new: true }
    );
    // sending respose
    res.json({ note });
    // catching error
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server Error:");
  }
});

// route 4 delete an existing notes using delete "./api/notes/deletenotes/:id". login required

// adding input validation

Router.delete("/deletenotes/:id", fetchuser, async (req, res) => {
  // find the note for delete & delete it
  try {
    let note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).send("Not Found");
    }
    // check wheter user aurthorised or not
    if (note.user.toString() !== req.user.id) {
      return res.status(401).send("Access Denied");
    }
    // find notes using id
    note = await Note.findByIdAndDelete(req.params.id);
    // sending respose
    res.json({ Success: "Note has been Deleted", note: note });
    // catching error
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server Error:");
  }
});

module.exports = Router;
