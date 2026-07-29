import { useThemeColor } from "@/hooks/use-theme-color";
import React from "react";
import { Platform, Pressable, Switch, SwitchProps, View } from "react-native";
import ThemeText from "./ThemeText";

interface Props extends SwitchProps {
  text?: string;
  value: boolean;
  className?: string;

  onValueChange: (value: boolean) => void;
}

const isAndroid = Platform.OS === "android";

const ThemedSwich = ({ text, value, className, onValueChange }: Props) => {
  const swichActiveColor = useThemeColor({}, "text");

  return (
    <Pressable
      className={`flex flex-row items-center justify-between active:opacity-80 mx-2 ${className}`}
      onPress={() => onValueChange(!value)}
    >
      {text ? <ThemeText type="h2">{text}</ThemeText> : <View />}
      <Switch
        value={value}
        onValueChange={onValueChange}
        thumbColor={isAndroid ? swichActiveColor : undefined}
        //ios_backgroundColor={value ? "green" : "red"}
        trackColor={{ false: "grey", true: "" }}
      />
    </Pressable>
  );
};

export default ThemedSwich;
