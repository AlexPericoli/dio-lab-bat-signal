import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { BatLogo } from "./src/components/BatLogo";
import { BatButton } from "./src/components/BatButton";
import { Form } from "./src/components/Form";

export default function App() {
  const [isActivatedBatSignal, setIsActivatedBatSignal] = useState(false);

  const handlePressOnOffButton = () => {
    setIsActivatedBatSignal(!isActivatedBatSignal);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      {isActivatedBatSignal ? (
        <>
          <Form />
          <BatButton title="Send" onPressOnOffButton={handlePressOnOffButton} />
        </>
      ) : (
        <>
          <BatLogo />
          <BatButton
            title="Activate Bat Signal"
            onPressOnOffButton={handlePressOnOffButton}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 150,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "space-around",
  },
  logo: {
    width: 260,
    height: 260,
  },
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
