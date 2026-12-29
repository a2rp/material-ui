// App.jsx: Owns demo records and preferences, then shares them across routes.
import { useState } from "react";
import { DirectionProvider } from "@base-ui/react/direction-provider";

import AppRoutes from "./AppRoutes.jsx";
import AppShell from "./components/app/AppShell.jsx";
import { initialPreferences, initialRequests } from "./data/requests.js";

const App = () => {
  const [requests, setRequests] = useState(initialRequests);
  const [preferences, setPreferences] = useState(initialPreferences);

  return (
    <DirectionProvider direction={preferences.direction}>
      <div dir={preferences.direction}>
        <AppShell preferences={preferences}>
          <AppRoutes
            requests={requests}
            setRequests={setRequests}
            preferences={preferences}
            setPreferences={setPreferences}
          />
        </AppShell>
      </div>
    </DirectionProvider>
  );
};

export default App;
