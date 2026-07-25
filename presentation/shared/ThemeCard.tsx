import React from "react";
import { View, ViewProps } from "react-native";

interface Props extends ViewProps {
  className?: string;
}

const ThemeCard = ({ className, children }: Props) => {
  return (
    <View
      className={`bg-gray-400/30 dark:bg-black/60 rounded-xl p-2 shadow shadow-black/5 ${className}`}
    >
      {children}
    </View>
  );
};

export default ThemeCard;
