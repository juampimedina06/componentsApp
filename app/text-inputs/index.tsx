import ThemeCard from "@/presentation/shared/ThemeCard";
import ThemedView from "@/presentation/shared/ThemedView";
import ThemeText from "@/presentation/shared/ThemeText";
import ThemeTextInput from "@/presentation/shared/ThemeTextInput";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";

const isIOS = Platform.OS === "ios";

const TextInputsScreen = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  return (
    <KeyboardAvoidingView behavior={"height"}>
      <ScrollView>
        <ThemedView margin>
          <ThemeCard className="mb-5">
            <ThemeTextInput
              placeholder="Nombre Completo"
              autoCapitalize={"words"}
              autoCorrect={false}
              onChangeText={(text) => setForm({ ...form, name: text })}
            />
            <ThemeTextInput
              placeholder="Correo Electronico"
              keyboardType="email-address"
              autoCorrect={false}
              onChangeText={(text) => setForm({ ...form, email: text })}
            />
          </ThemeCard>
          <ThemeCard className="my-2">
            <ThemeText>{JSON.stringify(form, null, 2)}</ThemeText>
          </ThemeCard>
          <ThemeCard className="my-2">
            <ThemeText>{JSON.stringify(form, null, 2)}</ThemeText>
          </ThemeCard>
          <ThemeCard className="my-2">
            <ThemeText>{JSON.stringify(form, null, 2)}</ThemeText>
          </ThemeCard>
          <ThemeCard className="my-2">
            <ThemeText>{JSON.stringify(form, null, 2)}</ThemeText>
          </ThemeCard>
          <ThemeCard className="my-2">
            <ThemeText>{JSON.stringify(form, null, 2)}</ThemeText>
          </ThemeCard>

          <ThemeCard className="mb-24">
            <ThemeTextInput
              placeholder="Telefono"
              keyboardType="phone-pad"
              onChangeText={(text) => setForm({ ...form, phone: text })}
            />
          </ThemeCard>
        </ThemedView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
export default TextInputsScreen;
