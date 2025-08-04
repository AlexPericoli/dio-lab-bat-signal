import { Image, StyleSheet } from "react-native";

export function BatLogo() {
  return (
    <Image
      style={styles.logo}
      source={require("../../assets/logo-batman.png")}
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 260,
    height: 260,
  },
});
