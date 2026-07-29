import ThemeButton from "@/presentation/shared/ThemeButton";
import ThemedView from "@/presentation/shared/ThemedView";
import { router } from "expo-router";
import React from "react";

const ModalScreen = () => {
  return (
    <ThemedView className="">
      <ThemeButton
        className="mx-4"
        onPress={() => router.push("/modal/modal-window")}
      >
        Abrir Modal
      </ThemeButton>
    </ThemedView>
  );
};

export default ModalScreen;
