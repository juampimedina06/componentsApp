import ThemedView from "@/presentation/shared/ThemedView";
import { Link } from "expo-router";
import React from "react";
import { Text } from "react-native";

const ModalScreen = () => {
  return (
    <ThemedView className="">
      <Link asChild href="/modal/modal-window">
        <Text className="text-light-text dark:text-dark-text my-2 text-xl ">
          Presiona para ver el modal
        </Text>
      </Link>
    </ThemedView>
  );
};

export default ModalScreen;
