import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  title: string;
  onPressOnOffButton: () => void;
};

export function BatButton({ onPressOnOffButton, title }: Props) {
  return (
    <TouchableOpacity onPress={onPressOnOffButton}>
      <View style={styles.activateButton}>
        <Text style={styles.activateButtonText}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  activateButton: {
    paddingHorizontal: 19,
    paddingVertical: 6,
    borderWidth: 2,
    borderColor: "#000",
    borderRadius: 10,
    backgroundColor: "#000",
  },
  activateButtonText: {
    color: "#fff",
    fontSize: 27,
    fontWeight: "bold",
  },
});
