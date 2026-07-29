import { useAnimation } from "@/hooks/useAnimation";
import React, { useState } from "react";
import {
    ActivityIndicator,
    Animated,
    ImageStyle,
    StyleProp,
    View,
} from "react-native";

interface Props {
  uri: string;
  style: StyleProp<ImageStyle>;
}

const FadeInImage = ({ uri, style }: Props) => {
  const [isLoading, setIsLoading] = useState(true);
  const { animatedOpacity, fadeIn } = useAnimation();

  return (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {isLoading && (
        <ActivityIndicator
          size={30}
          color="grey"
          style={{ position: "absolute" }}
        />
      )}
      <Animated.Image
        source={{ uri }}
        style={[style, { opacity: animatedOpacity }]}
        onLoadEnd={() => {
          fadeIn({
            duration: 2000,
          });
          setIsLoading(false);
        }}
      />
    </View>
  );
};

export default FadeInImage;
