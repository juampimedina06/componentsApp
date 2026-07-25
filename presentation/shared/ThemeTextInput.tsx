import React from "react";
import { TextInput, TextInputProps } from "react-native";

interface Props extends TextInputProps {
  className?: string;
}

const ThemeTextInput = ({ className, ...rest }: Props) => {
  return (
    <TextInput
      placeholderTextColor="grey"
      className={`py-4 px-2 text-black dark:text-white  ${className}`}
      {...rest}
    />
  );
};

export default ThemeTextInput;
