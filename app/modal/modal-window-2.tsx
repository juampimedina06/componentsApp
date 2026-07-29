import ThemeButton from "@/presentation/shared/ThemeButton";
import ThemedView from "@/presentation/shared/ThemedView";
import ThemeText from "@/presentation/shared/ThemeText";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Platform } from "react-native";

const ModalScreen2 = () => {
  return (
    <ThemedView
      className="justify-center items-center flex-1 "
      bgColor="#2321a5"
    >
      <ThemeText>Hola soy un modal 2</ThemeText>

      <ThemeButton onPress={() => router.dismiss()}>Cerrar</ThemeButton>

      <StatusBar style={Platform.OS === "ios" ? "light" : "auto"} />
    </ThemedView>
  );
};

export default ModalScreen2;
