/** @jsxImportSource react */
import { ThemeProvider } from "@material-tailwind/react";
import { useState } from "react";

import SearchBar from "./SearchBar.jsx";
import SongList from "./SongList.jsx";

export default function SongsPage() {
  const [filters, setFilters] = useState("");   // «q=…&type=…&themeId=…»

  return (
    <ThemeProvider>
      <main className="p-6 space-y-6">
        <SearchBar onFilter={setFilters} />   {/* emite el QS */}
        <SongList filters={filters} />        {/* lo consume */}
      </main>
    </ThemeProvider>
  );
}


