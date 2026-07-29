import ThemeButton from "@/presentation/shared/ThemeButton";
import ThemedView from "@/presentation/shared/ThemedView";
import ThemeText from "@/presentation/shared/ThemeText";
import { router } from "expo-router";
import { useRef, useState } from "react";
import {
  FlatList,
  Image,
  ImageSourcePropType,
  NativeScrollEvent,
  NativeSyntheticEvent,
  useWindowDimensions,
} from "react-native";

interface Slide {
  title: string;
  desc: string;
  img: ImageSourcePropType;
}

const items: Slide[] = [
  {
    title: "Titulo 1",
    desc: "Ea et eu enim fugiat sunt reprehenderit sunt aute quis tempor ipsum cupidatat et.",
    img: require("../../assets/images/slides/slide-1.png"),
  },
  {
    title: "Titulo 2",
    desc: "Anim est quis elit proident magna quis cupidatat curlpa labore Lorem ea. Exercitation mollit velit in aliquip tempor occaecat dolor minim amet dolor enim cillum excepteur. ",
    img: require("../../assets/images/slides/slide-2.png"),
  },
  {
    title: "Titulo 3",
    desc: "Ex amet duis amet nulla. Aliquip ea Lorem ea culpa consequat proident. Nulla tempor esse ad tempor sit amet Lorem. Velit ea labore aute pariatur commodo duis veniam enim.",
    img: require("../../assets/images/slides/slide-3.png"),
  },
];

const SlidesScreen = () => {
  const flatListRef = useRef<FlatList>(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isScrollEnabled, setIsScrollEnabled] = useState(false);

  const OnScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (isScrollEnabled) return;

    const { contentOffset, layoutMeasurement } = event.nativeEvent;

    const curentIndex = Math.floor(contentOffset.x / layoutMeasurement.width);

    setCurrentSlideIndex(curentIndex > 0 ? curentIndex : 0);
    if (curentIndex === items.length - 1) {
      setIsScrollEnabled(true);
    }
  };

  const scrollToSlide = (index: number) => {
    if (flatListRef.current) {
      flatListRef.current.scrollToIndex({ index: index, animated: true });
    }
  };

  return (
    <ThemedView>
      <FlatList
        ref={flatListRef}
        data={items}
        keyExtractor={(item) => item.title}
        renderItem={({ item }) => {
          return <SlideItem item={item} />;
        }}
        horizontal
        pagingEnabled
        scrollEnabled={isScrollEnabled} //para que no ande el scroll
        onScroll={OnScroll}
      />
      {currentSlideIndex === items.length - 1 ? (
        <ThemeButton
          onPress={() => router.dismiss()} //hace que me vuelva al index de home
          className="absolute bottom-10 right-5 w-[150px]"
        >
          Finalizar
        </ThemeButton>
      ) : (
        <ThemeButton
          onPress={() => scrollToSlide(currentSlideIndex + 1)}
          className="absolute bottom-10 right-5 w-[150px]"
        >
          Siguente
        </ThemeButton>
      )}
    </ThemedView>
  );
};
export default SlidesScreen;

interface SlideItemProps {
  item: Slide;
}

const SlideItem = ({ item }: SlideItemProps) => {
  const { width } = useWindowDimensions();
  const { title, desc, img } = item;

  return (
    <ThemedView
      className="p-10 flex-1 justify-center bg-red-500"
      style={{ width }}
    >
      <Image
        source={img}
        style={{
          width: width * 0.7,
          height: width * 0.7,
          resizeMode: "center",
          alignSelf: "center",
        }}
      />

      <ThemeText
        type="h1"
        className="text-light-primary dark:text-dark-primary "
      >
        {title}
      </ThemeText>

      <ThemeText type="h2" className="mt-10 ">
        {desc}
      </ThemeText>
    </ThemedView>
  );
};
