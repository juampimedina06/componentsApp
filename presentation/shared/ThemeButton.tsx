import React from "react";
import { Pressable, PressableProps, Text } from "react-native";

interface Props extends PressableProps {
  className?: string;
  children: string;
}

const ThemeButton = ({ className, children, ...rest }: Props) => {
  return (
    <Pressable
      className={`bg-light-primary dark:bg-dark-primary rounded-xl px-4 py-2 items-center active:opacity-80 ${className}`}
      {...rest}
    >
      <Text className=" text-black dark:text-white text-2xl">{children}</Text>
    </Pressable>
  );
};

export default ThemeButton;
