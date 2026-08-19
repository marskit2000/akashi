import { Text, TextInput, View } from "react-native";

type AuthFieldProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "number-pad";
};

export function AuthField({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = "default",
}: AuthFieldProps) {
  return (
    <View className="mb-4">
      <Text className="mb-2 text-xs uppercase tracking-widest text-mist">{label}</Text>
      <TextInput
        className="rounded-2xl bg-ink-soft px-4 py-3 text-base text-parchment"
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#6f6b90"
        autoCapitalize="none"
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
      />
    </View>
  );
}
