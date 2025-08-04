import { useState } from "react";
import { View, TextInput, StyleSheet, Text } from "react-native";
import { UrgencySelect } from "./Picker";

type Props = {
  inputName;
  inputPlaceholder;
  textarea?;
};

export function Form() {
  const [selectedValue, setSelectedValue] = useState("");

  function Input({ inputName, inputPlaceholder, textarea }: Props) {
    return (
      <View style={styles.inputContainer}>
        <Text style={styles.placeholder}>{inputPlaceholder}</Text>
        <TextInput
          multiline
          style={textarea ? styles.inputArea : styles.input}
          id={inputName}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Input inputName="name" inputPlaceholder="Name" />
      <Input inputName="phone" inputPlaceholder="Phone" />
      <Input inputName="contact" inputPlaceholder="Contact" />
      <Input textarea inputName="location" inputPlaceholder="Location" />
      <UrgencySelect
        selectedValue={selectedValue}
        setSelectedValue={setSelectedValue}
      />
    </View>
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
