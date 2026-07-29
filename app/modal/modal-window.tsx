import ThemeButton from "@/presentation/shared/ThemeButton";
import ThemedView from "@/presentation/shared/ThemedView";
import ThemeText from "@/presentation/shared/ThemeText";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Platform } from "react-native";

const ModalScreen = () => {
  return (
    <ThemedView
      className="justify-center items-center flex-1 "
      bgColor="#A52182"
    >
      <ThemeText>Hola como vas soy un modal</ThemeText>

      <ThemeButton onPress={() => router.push("/modal/modal-window-2")}>
        Otro Modal
      </ThemeButton>

      <StatusBar style={Platform.OS === "ios" ? "light" : "auto"} />
    </ThemedView>
  );
};

export default ModalScreen;
