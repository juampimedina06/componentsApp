import ThemeCard from "@/presentation/shared/ThemeCard";
import ThemedSwich from "@/presentation/shared/ThemedSwich";
import ThemedView from "@/presentation/shared/ThemedView";
import { useState } from "react";

const Switches = () => {
  const [state, setState] = useState({
    isActive: true,
    isHungry: false,
    isHappy: true,
  });

  return (
    <ThemedView margin className="mt-2">
      <ThemeCard>
        {/* <Switch
          trackColor={{ false: "#767577", true: "#81b0ff" }}
          thumbColor={state.isActive ? "#f5dd4b" : "#f4f3f4"}
          ios_backgroundColor="#3e3e3e"
          onValueChange={(value) => setState({ ...state, isActive: value })}
          value={state.isActive}
        /> */}
        <ThemedSwich
          text="Activo"
          onValueChange={(value) => setState({ ...state, isActive: value })}
          className="mb-3"
          value={state.isActive}
        />
        <ThemedSwich
          text="Hambriento"
          onValueChange={(value) => setState({ ...state, isHungry: value })}
          className="mb-3"
          value={state.isHungry}
        />
        <ThemedSwich
          text="Contento"
          onValueChange={(value) => setState({ ...state, isHappy: value })}
          className="mb-3"
          value={state.isHappy}
        />
      </ThemeCard>
    </ThemedView>
  );
};
export default Switches;
