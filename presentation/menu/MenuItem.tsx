import { useThemeColor } from "@/hooks/use-theme-color";
import { Ionicons } from "@expo/vector-icons";
import { Href, router } from "expo-router";
import React from "react";
import { Pressable, View } from "react-native";
import ThemeText from "../shared/ThemeText";

interface Props {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  name: string;

  isFirst?: boolean;
  isLast?: boolean;
}

const MenuItem = ({
  title,
  icon,
  name,
  isFirst = false,
  isLast = false,
}: Props) => {
  const [routName] = name.split("/");
  const primaryColor = useThemeColor({}, "primary");

  return (
    <Pressable
      onPress={() => router.push(routName as Href)}
      className="bg-white dark:bg-black/15 px-5 py-2"
      style={{
        ...(isFirst && {
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
          paddingTop: 12,
        }),
        ...(!isLast && {
          borderBottomLeftRadius: 12,
          borderBottomRightRadius: 12,
          paddingBottom: 12,
        }),
      }}
    >
      <View className="flex-row items-center">
        <Ionicons name={icon} size={24} color={primaryColor} className="mr-5" />
        <ThemeText type="h2">{title}</ThemeText>
      </View>
    </Pressable>
  );
};

export default MenuItem;
