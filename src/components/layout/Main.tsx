import { useState } from "react";
import NotesContainer from "../ui/NotesContainer";
import ProgressContainer from "../ui/ProgressContainer";

import "./Main.css";
import ToggleSwitch from "../ui/ToggleSwitch";

export default function Main() {
  const [displayNotes, setDisplayNotes] = useState(true);
  return (
    <main>
      <div className="filter-and-sort">
        <ToggleSwitch
          notesVisible={displayNotes}
          onToggle={() => setDisplayNotes(!displayNotes)}
        />
      </div>
      {displayNotes ? <NotesContainer /> : <ProgressContainer />}
    </main>
  );
}
