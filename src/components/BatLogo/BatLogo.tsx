import React from "react";
import { View, Text, Image, Dimensions } from "react-native";

import { styles } from "./BatLogoStyles";

import BatLogoImage from "../../../assets/bat-logo.png";

export function BatLogo() {
  const screenWidth = Dimensions.get("window").width;

  return (
    <>
      <Text style={styles.title}>BAT PASS GENERATOR</Text>
      <Image
        source={BatLogoImage}
        style={{ resizeMode: "contain", height: 180, width: "100%" }}
      />
    </>
  );
}
