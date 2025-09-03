import React, { useState } from "react";
import { Pressable, Text } from "react-native";
import { BatTextInput } from "../BatTextInput/BatTextInput";
import * as Clipboard from "expo-clipboard";

import generatePassword from "../../services/passwordService";

import { styles } from "./BatButtonStyles";

export function BatButton() {
  const [pass, setPass] = useState("");

  function handleGenerateButton() {
    let generateToken = generatePassword();
    setPass(generateToken);
  }

  function handleCopyButton() {
    Clipboard.setStringAsync(pass);
  }

  return (
    <>
      <BatTextInput pass={pass} />
      <Pressable onPress={handleGenerateButton} style={styles.button}>
        <Text style={styles.text}>GENERATE</Text>
      </Pressable>

      <Pressable
        onPress={() => console.log("Clicou no Pressable")}
        style={styles.button}
      >
        <Text style={styles.text} onPress={handleCopyButton}>
          ⚡ Copy
        </Text>
      </Pressable>
    </>
  );
}
