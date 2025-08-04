import { StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

type Props = {
  selectedValue: string;
  setSelectedValue: React.Dispatch<React.SetStateAction<string>>;
};

export function UrgencySelect({ selectedValue, setSelectedValue }: Props) {
  return (
    <Picker
      selectedValue={selectedValue}
      style={styles.picker}
      onValueChange={(itemValue) => setSelectedValue(itemValue)}
    >
      <Picker.Item label="Urgency ?" value="" />
      <Picker.Item label="Yes" value="yes" />
      <Picker.Item label="No" value="no" />
    </Picker>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "90%",
    backgroundColor: "#fff",
  },
  inputContainer: {
    width: "100%",
    paddingVertical: 14,
  },
  input: {
    height: 45,
    color: "#000",
    width: "100%",
    borderWidth: 2,
    borderColor: "#000",
    borderRadius: 8,
  },
  inputArea: {
    height: 100,
    color: "#000",
    width: "100%",
    borderWidth: 2,
    borderColor: "#000",
    borderRadius: 8,
  },
  placeholder: {
    color: "#000",
  },
  picker: {
    height: 50,
    width: "100%",
    borderWidth: 2,
    borderColor: "#000",
  },
});
