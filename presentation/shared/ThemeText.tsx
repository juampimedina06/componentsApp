import React from "react";
import { Text, TextProps } from "react-native";

type TextType = "normal" | "h1" | "h2" | "semi-bold" | "link";

interface Props extends TextProps {
  className?: string;
  type?: TextType;
}

const ThemeText = ({ className, type = "normal", ...rest }: Props) => {
  return (
    <Text
      className={[
        "text-light-text dark:text-dark-text",
        type === "normal" && "text-base",
        type === "h1" && "text-2xl",
        type === "h2" && "text-xl",
        type === "semi-bold" && "font-semibold",
        type === "link" && "text-blue-500 underline",
        className,
      ].join(" ")}
      {...rest}
    />
  );
};

export default ThemeText;
