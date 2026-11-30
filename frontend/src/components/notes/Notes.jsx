import "../todo/todo.css"

function Notes() {
  return (
    <>
      {/* Notes Screen */}
      <div id="notes-screen" >
        <button id="add-note-btn">
          <i className="fa-solid fa-plus"></i>
        </button>

        <div id="notes-container"></div>
      </div>

      {/* Note Editor */}
      <div id="note-editor" >
        <div className="toolbar">
          <button id="bold-btn" type="button">
            <i className="fa-solid fa-bold"></i>
          </button>

          <button id="italic-btn" type="button">
            <i className="fa-solid fa-italic"></i>
          </button>

          <button id="underline-btn" type="button">
            <i className="fa-solid fa-underline"></i>
          </button>

          <input
            type="color"
            id="color-input"
          />
        </div>

        <div
          id="editor"
          contentEditable={true}
          spellCheck={true}
        ></div>

        <button id="save-btn" type="button">
          <i className="fa-solid fa-check"></i>
        </button>
      </div>
    </>
  );
}

export default Notes;
